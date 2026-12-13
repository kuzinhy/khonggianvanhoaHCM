import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  HeartHandshake,
  Layers,
  PlusCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Send,
  Award,
  Volume2,
  VolumeX,
  Wand2,
  Download,
  Printer,
} from 'lucide-react';
import {
  createPracticeTask,
  fetchCommunitySummary,
  submitCitizenSatisfaction,
  syncQd144Submission,
  updatePracticeTaskProgress,
  type CitizenSatisfactionDto,
  type Directive07PracticeTaskDto,
  type AiSuggestedModelDto,
} from '../services/communitySyncService';
import { HcmAiModelAdvisor } from './HcmAiModelAdvisor';
import {
  DIRECTIVE_07_OFFICIAL_DOCS,
  FOUR_XIN_FOUR_LUON,
  KGVH_SIX_STANDARDS,
  SIX_RO_FRAMEWORK,
  SYMPOSIUM_BEST_MODELS,
  SYMPOSIUM_META,
  SYMPOSIUM_PAPERS,
  type SymposiumBestModel,
} from '../data/hcmDirective07SymposiumData';
import {
  DIRECTIVE_ONE_PAGE_SUMMARIES,
  PRACTICE_DOCUMENT_TEMPLATES,
  downloadTemplateAsWordDoc,
  printTemplateA4,
} from '../data/hcmPracticeTemplatesData';

type PracticeTab =
  | 'TASKS_6_RO'
  | 'HCM_METHOD'
  | 'CITIZEN_MEASURE'
  | 'SELF_EXEMPLAR'
  | 'SYMPOSIUM_KB'
  | 'KGVH_STANDARDS'
  | 'AI_ADVISOR';

const PILLAR_LABELS: Record<Directive07PracticeTaskDto['pillar'], { label: string; cls: string }> = {
  DOI_MOI: {
    label: '1. Đổi mới · Dám nghĩ dám làm',
    cls: 'bg-indigo-100 text-indigo-900 border-indigo-200',
  },
  CONG_VU: {
    label: '2. Đạo đức công vụ · Chống lãng phí',
    cls: 'bg-amber-100 text-amber-950 border-amber-200',
  },
  PHUC_VU_DAN: {
    label: '3. Phục vụ Nhân dân · An sinh khu phố',
    cls: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  },
};

const HCM_METHOD_SCENARIOS = [
  {
    id: 'm1',
    methodTitle: 'Phương pháp Điều tra, Nghiên cứu, Bám sát thực tiễn',
    situation:
      'Khu phố nhận phản ánh về tình trạng ngập cục bộ và rác tồn đọng tại một tuyến hẻm nhỏ sau mưa lớn. Theo phương pháp làm việc của Bác Hồ, cán bộ nên xử lý thế nào?',
    options: [
      'Chờ cuối tháng họp giao ban rồi mới tổng hợp báo cáo lên cấp trên.',
      'Xuống ngay hiện trường cùng Ban điều hành khu phố và hộ dân khảo sát thực tế, tìm nguyên nhân gốc rễ rồi bàn giải pháp khắc phục tức thì.',
      'Gửi văn bản nhắc nhở chung cho toàn khu phố tự dọn dẹp.',
    ],
    bestIdx: 1,
    lesson:
      'Bác Hồ dạy: "Không điều tra, không có quyền nói". Bám sát cơ sở, lắng nghe trực tiếp tiếng nói người dân là bước đầu tiên của phương pháp giải quyết vấn đề hiệu quả.',
  },
  {
    id: 'm2',
    methodTitle: 'Phương pháp Làm việc Khoa học — Nói ngắn gọn, Rõ việc, Rõ người',
    situation:
      'Cuộc họp triển khai kế hoạch chuyển đổi số tại Phường Thủ Dầu Một thường kéo dài 2 giờ nhưng sau họp không rõ ai phụ trách phần việc nào.',
    options: [
      'Chuẩn bị tài liệu trước cuộc họp, trình bày trọng tâm trong 45 phút, chốt bảng phân công "6 Rõ" (Rõ người, Rõ việc, Rõ thời gian, Rõ trách nhiệm, Rõ sản phẩm, Rõ thẩm quyền) ngay cuối buổi.',
      'Kéo dài thêm thời gian họp để mọi người phát biểu tự do không cần biên bản.',
      'Chỉ đọc lại nguyên văn công văn cấp trên mà không phân công cụ thể.',
    ],
    bestIdx: 0,
    lesson:
      'Chỉ thị 07-CT/TW nhấn mạnh: học tập Phương pháp Hồ Chí Minh là chống họp hành hình thức, làm việc khoa học, nói ít làm nhiều và ra sản phẩm đo lường được.',
  },
  {
    id: 'm3',
    methodTitle: 'Phương pháp Nêu gương — "Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn"',
    situation:
      'Phường phát động phong trào tiết kiệm điện, văn phòng phẩm và xây dựng công sở không rác thải nhựa.',
    options: [
      'Chỉ treo khẩu hiệu tuyên truyền ở hành lang để mọi người tự giác.',
      'Người đứng đầu và cán bộ, đảng viên đi đầu thực hiện tắt thiết bị khi rời phòng, sử dụng bình nước cá nhân, số hóa văn bản giảm in ấn trước, rồi lan tỏa toàn cơ quan.',
      'Chỉ áp dụng cho đoàn viên thanh niên và nhân viên mới.',
    ],
    bestIdx: 1,
    lesson:
      'Bác Hồ luôn nêu gương từ chiếc phong bì dùng lại hai mặt đến việc tiết kiệm từng hạt gạo. Cán bộ chức vụ càng cao càng phải làm gương thực chất.',
  },
  {
    id: 'm4',
    methodTitle: 'Phương pháp Dân vận khéo — "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm"',
    situation:
      'Một số hộ dân còn băn khoăn khi thực hiện chủ trương chỉnh trang đô thị, mở rộng tuyến hẻm văn minh tại khu phố.',
    options: [
      'Áp đặt quyết định hành chính ngay lập tức mà không giải thích.',
      'Kiên trì đến từng hộ trao đổi chân tình, công khai minh bạch lợi ích chung của tuyến hẻm sáng - xanh - sạch - đẹp và lắng nghe nguyện vọng hợp lý của bà con.',
      'Bỏ qua không thực hiện nữa vì ngại khó.',
    ],
    bestIdx: 1,
    lesson:
      'Bác dạy trong bài báo "Dân vận" (15/10/1949): "Dân vận khéo thì việc gì cũng thành công". Việc gì có lợi cho dân phải hết sức làm, và phải bàn bạc để dân hiểu, dân tin, dân đồng lòng.',
  },
  {
    id: 'm5',
    methodTitle: 'Phương pháp Kiểm tra, Đôn đốc đến cùng — Không né tránh, Đùn đẩy',
    situation:
      'Một hồ sơ hành chính của người dân có yếu tố liên quan đến hai bộ phận chuyên môn dễ phát sinh chậm trễ.',
    options: [
      'Hướng dẫn người dân tự đi lại nhiều lần giữa các phòng ban.',
      'Cán bộ tiếp nhận chủ động phối hợp liên thông nội bộ, theo dõi tiến độ đến khi trả kết quả đúng hoặc sớm hơn hẹn cho người dân.',
      'Đẩy hồ sơ sang bộ phận khác để tránh trách nhiệm.',
    ],
    bestIdx: 1,
    lesson:
      'Theo Chỉ thị 07-CT/TW, đạo đức công vụ và kỷ luật thực thi đòi hỏi kiên quyết không né tránh, đùn đẩy trách nhiệm; lấy sự hài lòng của Nhân dân làm thước đo cuối cùng.',
  },
];

const ROLE_CHECKLISTS: Record<
  'LEADER' | 'CADRE' | 'CITIZEN',
  { title: string; subtitle: string; items: string[] }
> = {
  LEADER: {
    title: 'Người đứng đầu & Cán bộ lãnh đạo',
    subtitle: 'Trọng tâm Chỉ thị 07: Bản lĩnh chính trị, dám nghĩ dám làm, dám chịu trách nhiệm & nêu gương đi đầu',
    items: [
      'Chủ động đề xuất ít nhất 01 sáng kiến cải tiến quy trình hoặc mô hình phục vụ nhân dân tại đơn vị.',
      'Kiên quyết không né tránh, không đùn đẩy trách nhiệm khi xử lý việc khó, việc mới của Phường.',
      'Tổ chức họp gọn, rõ việc – rõ người – rõ thời hạn – rõ sản phẩm đầu ra.',
      'Trực tiếp đối thoại, lắng nghe và giải quyết kịp thời kiến nghị chính đáng của người dân cơ sở.',
      'Gương mẫu thực hành cần, kiệm, liêm, chính, chống lãng phí thời gian và ngân sách công.',
    ],
  },
  CADRE: {
    title: 'Cán bộ, Công chức & Đảng viên',
    subtitle: 'Trọng tâm Chỉ thị 07 & QĐ 144: Đạo đức công vụ, kỷ luật thực thi và phương pháp làm việc khoa học',
    items: [
      'Đi làm đúng giờ, giữ thái độ niềm nở, tôn trọng và tận tâm hướng dẫn người dân đến giao dịch.',
      'Giải quyết công việc đúng hoặc sớm hơn thời hạn, không gây phiền hà, sách nhiễu.',
      'Đăng ký và hoàn thành ít nhất 01 việc làm thiết thực theo lời Bác trong quý.',
      'Tự học, ứng dụng chuyển đổi số nâng cao hiệu suất làm việc hằng ngày.',
      'Giữ gìn đoàn kết nội bộ Chi bộ, thẳng thắn tự phê bình và phê bình mang tính xây dựng.',
    ],
  },
  CITIZEN: {
    title: 'Nhân dân, Đoàn viên & Thanh niên',
    subtitle: 'Trọng tâm Chỉ thị 07: Thực hành nếp sống văn minh, nghĩa tình ngay tại gia đình và khu phố',
    items: [
      'Giữ gìn vệ sinh môi trường, phân loại rác và xây dựng tuyến hẻm xanh – sạch – đẹp.',
      'Ứng xử văn minh trên không gian mạng, chia sẻ thông tin chính thống, tích cực về quê hương Đất Thủ.',
      'Tích cực tham gia các hoạt động tương thân tương ái, giúp đỡ hàng xóm, người yếu thế.',
      'Chấp hành nghiêm luật giao thông và quy ước cộng đồng tại Phường Thủ Dầu Một, TP.HCM.',
      'Duy trì thói quen đọc sách, học tập suốt đời và giáo dục con cháu theo 5 Điều Bác Hồ dạy.',
    ],
  },
};

export const HcmDirective07PracticeView: React.FC<{
  onBackToFoyer?: () => void;
}> = ({ onBackToFoyer }) => {
  const [activeTab, setActiveTab] = useState<PracticeTab>('TASKS_6_RO');
  const [tasks, setTasks] = useState<Directive07PracticeTaskDto[]>([]);
  const [feedbacks, setFeedbacks] = useState<CitizenSatisfactionDto[]>([]);
  const [avgSatisfaction, setAvgSatisfaction] = useState<number>(5.0);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string>('');

  // Form Đăng ký Việc làm 6 Rõ
  const [taskName, setTaskName] = useState('');
  const [taskUnit, setTaskUnit] = useState('Chi bộ Khu phố 1 · Phường Thủ Dầu Một, TP.HCM');
  const [taskPillar, setTaskPillar] = useState<Directive07PracticeTaskDto['pillar']>('PHUC_VU_DAN');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDeliverable, setTaskDeliverable] = useState('');
  const [taskAuthority, setTaskAuthority] = useState('Chi ủy Chi bộ / Bộ phận chuyên môn Phường Thủ Dầu Một');
  const [taskDeadline, setTaskDeadline] = useState('31/12/2026');
  const [submittingTask, setSubmittingTask] = useState(false);

  // Interactive Method Scenarios
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  // Citizen Satisfaction Form
  const [citizenName, setCitizenName] = useState('');
  const [citizenArea, setCitizenArea] = useState('Khu phố 1, Phường Thủ Dầu Một, TP.HCM');
  const [citizenRating, setCitizenRating] = useState<number>(5);
  const [citizenCategory, setCitizenCategory] = useState('Thái độ phục vụ hành chính công');
  const [citizenComment, setCitizenComment] = useState('');
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  // Self-Exemplar Role Checklist
  const [selectedRole, setSelectedRole] = useState<'LEADER' | 'CADRE' | 'CITIZEN'>('CADRE');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [selfName, setSelfName] = useState('');
  const [selfUnit, setSelfUnit] = useState('Chi bộ Khu phố 1 · Phường Thủ Dầu Một, TP.HCM');
  const [savingSelf, setSavingSelf] = useState(false);

  // Tab 5: Kỷ yếu Khoa học Chỉ thị 07 & Mô hình Hay
  const [symposiumFilter, setSymposiumFilter] = useState<'ALL' | 'MODELS' | 'PHAN_1' | 'PHAN_2' | 'PHAN_3'>('ALL');
  const [symposiumSearch, setSymposiumSearch] = useState('');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Tab 6: Tự đánh giá KGVH 6 Tiêu chuẩn (Chỉ thị 21-CT/TU)
  const [kgvhSpaceName, setKgvhSpaceName] = useState('Không gian Văn hóa Hồ Chí Minh Khu phố 1 · Phường Thủ Dầu Một');
  const [kgvhEvaluator, setKgvhEvaluator] = useState('');
  const [kgvhChecked, setKgvhChecked] = useState<Record<string, boolean>>({});
  const [savingKgvh, setSavingKgvh] = useState(false);

  const showToast = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice((prev) => (prev === msg ? '' : prev)), 4500);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleSpeech = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('Trình duyệt hiện tại chưa hỗ trợ đọc giọng nói TTS.');
      return;
    }
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'vi-VN';
    utter.rate = 0.98;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utter);
  };

  const handleApplyBestModel = (model: SymposiumBestModel) => {
    setTaskPillar(model.pillar);
    setTaskTitle(model.prefillTask.taskTitle);
    setTaskDeliverable(model.prefillTask.deliverable);
    setTaskAuthority(model.prefillTask.authority);
    setTaskDeadline(model.prefillTask.deadline);
    setActiveTab('TASKS_6_RO');
    showToast(`Đã nạp mẫu mô hình "${model.name}" vào Phiếu Thực Hành 6 Rõ. Vui lòng điền họ tên và bấm Đăng ký!`);
  };

  const handleApplyAiSuggestedModel = (model: AiSuggestedModelDto) => {
    setTaskPillar(model.pillar);
    setTaskTitle(`${model.modelName}: ${model.sixRoBlueprint.roViec}`);
    setTaskDeliverable(model.sixRoBlueprint.roSanPham);
    setTaskAuthority(model.sixRoBlueprint.roThamQuyen);
    setTaskDeadline(model.sixRoBlueprint.roThoiGian || '31/12/2026');
    setActiveTab('TASKS_6_RO');
    showToast(`Đã nạp đề xuất AI "${model.modelName}" vào Phiếu Thực Hành 6 Rõ!`);
  };

  const loadData = async () => {
    setLoading(true);
    const summary = await fetchCommunitySummary();
    if (summary) {
      setTasks(summary.practiceTasks || []);
      setFeedbacks(summary.citizenFeedback || []);
      setAvgSatisfaction(summary.totals?.avgSatisfaction ?? 5.0);
    }
    setLoading(false);
  };

  useEffect(() => {
    void loadData();
  }, []);

  const completedCount = useMemo(() => tasks.filter((t) => t.status === 'HOAN_THANH').length, [tasks]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim() || !taskTitle.trim()) return;
    setSubmittingTask(true);
    const created = await createPracticeTask({
      fullName: taskName.trim(),
      unit: taskUnit.trim(),
      pillar: taskPillar,
      taskTitle: taskTitle.trim(),
      deliverable: taskDeliverable.trim() || 'Hoàn thành đúng tiến độ, có sản phẩm phục vụ nhân dân',
      authority: taskAuthority.trim() || 'Chi ủy Chi bộ / Bộ phận chuyên môn Phường Thủ Dầu Một',
      deadline: taskDeadline.trim() || '31/12/2026',
    });
    setSubmittingTask(false);
    if (created) {
      setTasks((prev) => [created, ...prev]);
      setTaskTitle('');
      setTaskDeliverable('');
      showToast('Đã đăng ký Phiếu Thực Hành 6 Rõ và đồng bộ về hệ thống Đảng ủy Phường!');
    }
  };

  const handleStepProgress = async (task: Directive07PracticeTaskDto) => {
    const nextProgress = task.progress >= 100 ? 100 : Math.min(100, task.progress + 25);
    const updated = await updatePracticeTaskProgress(task.id, nextProgress);
    if (updated) {
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      showToast(
        updated.status === 'HOAN_THANH'
          ? `Chúc mừng! Đã hoàn thành 100% phần việc: "${updated.taskTitle}".`
          : `Đã cập nhật tiến độ lên ${updated.progress}%.`
      );
    }
  };

  const handleSubmitSatisfaction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!citizenComment.trim()) return;
    setSubmittingFeedback(true);
    const created = await submitCitizenSatisfaction({
      citizenName: citizenName.trim() || 'Người dân Phường Thủ Dầu Một',
      area: citizenArea.trim(),
      rating: citizenRating,
      category: citizenCategory,
      comment: citizenComment.trim(),
    });
    setSubmittingFeedback(false);
    if (created) {
      const nextList = [created, ...feedbacks];
      setFeedbacks(nextList);
      const nextAvg = Number(
        (nextList.reduce((acc, item) => acc + item.rating, 0) / nextList.length).toFixed(1)
      );
      setAvgSatisfaction(nextAvg);
      setCitizenComment('');
      showToast('Cảm ơn đánh giá của quý bà con! Ý kiến đã được ghi nhận vào Thước đo hài lòng Chỉ thị 07.');
    }
  };

  const roleConfig = ROLE_CHECKLISTS[selectedRole];
  const roleCheckedCount = roleConfig.items.filter((_, idx) => checkedItems[`${selectedRole}-${idx}`]).length;
  const roleScore = Math.round((roleCheckedCount / roleConfig.items.length) * 100);

  const handleSaveSelfEval = async () => {
    setSavingSelf(true);
    const rankLabel =
      roleScore >= 90
        ? `Gương mẫu tiêu biểu Chỉ thị 07 (${roleConfig.title})`
        : roleScore >= 60
        ? `Hoàn thành tốt thực hành Chỉ thị 07 (${roleConfig.title})`
        : `Đang rèn luyện theo Chỉ thị 07 (${roleConfig.title})`;
    await syncQd144Submission({
      fullName: selfName.trim() || 'Đảng viên / Công dân Phường Thủ Dầu Một',
      unit: selfUnit.trim(),
      totalScore: roleScore,
      maxScore: 100,
      rankLabel,
    });
    setSavingSelf(false);
    showToast(`Đã lưu kết quả Tự soi Trách nhiệm Nêu gương (${roleScore}/100 điểm) lên hệ thống báo cáo!`);
  };

  // Filtered Kỷ yếu papers & models (Tab 5)
  const filteredSymposiumPapers = useMemo(() => {
    const q = symposiumSearch.trim().toLowerCase();
    return SYMPOSIUM_PAPERS.filter((p) => {
      if (symposiumFilter === 'MODELS') return false;
      if (symposiumFilter !== 'ALL' && p.part !== symposiumFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.authorUnit.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.keyQuote.toLowerCase().includes(q)
      );
    });
  }, [symposiumFilter, symposiumSearch]);

  const filteredBestModels = useMemo(() => {
    if (symposiumFilter !== 'ALL' && symposiumFilter !== 'MODELS') return [];
    const q = symposiumSearch.trim().toLowerCase();
    return SYMPOSIUM_BEST_MODELS.filter((m) => {
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.thuDauMotAdaptation.toLowerCase().includes(q)
      );
    });
  }, [symposiumFilter, symposiumSearch]);

  // 6 Standards KGVH score (Tab 6)
  const totalKgvhIndicators = useMemo(
    () => KGVH_SIX_STANDARDS.reduce((acc, s) => acc + s.indicators.length, 0),
    []
  );
  const checkedKgvhCount = useMemo(
    () => Object.values(kgvhChecked).filter(Boolean).length,
    [kgvhChecked]
  );
  const kgvhScore = Math.round((checkedKgvhCount / Math.max(1, totalKgvhIndicators)) * 100);

  const stageProgress = useMemo(() => {
    const calc = (stage: 'TRI' | 'TINH' | 'HANH') => {
      const stds = KGVH_SIX_STANDARDS.filter((s) => s.thamSauStage === stage);
      let total = 0;
      let done = 0;
      for (const s of stds) {
        s.indicators.forEach((_, idx) => {
          total += 1;
          if (kgvhChecked[`${s.id}-${idx}`]) done += 1;
        });
      }
      return Math.round((done / Math.max(1, total)) * 100);
    };
    return { TRI: calc('TRI'), TINH: calc('TINH'), HANH: calc('HANH') };
  }, [kgvhChecked]);

  const handleSaveKgvhAssessment = async () => {
    setSavingKgvh(true);
    const tier =
      kgvhScore >= 90
        ? 'KGVH Tiêu biểu xuất sắc (Thấm sâu Tri-Tình-Hành)'
        : kgvhScore >= 70
        ? 'KGVH Đạt chuẩn Chỉ thị 21-CT/TU'
        : 'KGVH Đang nâng chất theo 6 Tiêu chuẩn';
    await syncQd144Submission({
      fullName: kgvhEvaluator.trim() || 'Ban điều hành KGVH Phường Thủ Dầu Một',
      unit: kgvhSpaceName.trim(),
      totalScore: kgvhScore,
      maxScore: 100,
      rankLabel: `${tier} (${kgvhScore}/100)`,
    });
    setSavingKgvh(false);
    showToast(`Đã lưu kết quả Tự đánh giá KGVH theo 6 Tiêu chuẩn (${kgvhScore}/100 điểm) về hệ thống Đảng ủy!`);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-10">
      {/* Hero Banner Chỉ thị 07-CT/TW */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#751D2C] via-[#8B2332] to-[#4A0F1A] text-white p-6 sm:p-8 shadow-xl border border-amber-400/40">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {onBackToFoyer && (
                <button
                  type="button"
                  onClick={onBackToFoyer}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold text-amber-100 cursor-pointer transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Trang chủ</span>
                </button>
              )}
              <span className="px-3 py-1 rounded-full bg-amber-400/25 border border-amber-300/50 text-amber-200 text-xs font-black uppercase tracking-wider">
                Chỉ thị số 07-CT/TW (13/7/2026)
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/40 text-emerald-100 text-xs font-bold">
                Phường Thủ Dầu Một · TP. Hồ Chí Minh
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-black text-white leading-tight">
              Thực Hành Theo Bác — Phương Châm “6 Rõ” &amp; “4 Xin, 4 Luôn”
            </h1>
            <p className="text-sm text-rose-100/95 leading-relaxed">
              Chuyển mạnh từ <strong>“học tập”</strong> sang <strong>“thực hành thường xuyên, thực chất”</strong> theo Chỉ thị 07-CT/TW, Chỉ thị 21-CT/TU và{' '}
              <strong className="text-amber-200">Kỷ yếu Hội thảo Khoa học TP.HCM (12/2026)</strong> — lấy{' '}
              <strong className="text-amber-200">sự hài lòng và niềm tin của Nhân dân</strong> làm thước đo cao nhất.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-3 text-center">
              <div className="text-2xl font-black text-amber-300">{tasks.length}</div>
              <div className="text-[11px] text-rose-100">Việc làm 6 Rõ</div>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-3 text-center">
              <div className="text-2xl font-black text-emerald-300">{completedCount}</div>
              <div className="text-[11px] text-rose-100">Đã hoàn thành</div>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-3 text-center">
              <div className="text-2xl font-black text-amber-200">{avgSatisfaction}★</div>
              <div className="text-[11px] text-rose-100">Hài lòng dân</div>
            </div>
          </div>
        </div>
      </section>

      {notice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-900 flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* 6 Sub-tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 bg-white p-2 rounded-2xl border border-rose-200/80 shadow-xs">
        {[
          { id: 'TASKS_6_RO' as const, label: '1. Nhật ký Thực hành "6 Rõ"', icon: ClipboardCheck },
          { id: 'HCM_METHOD' as const, label: '2. Phương pháp Hồ Chí Minh (Tình huống)', icon: Compass },
          { id: 'CITIZEN_MEASURE' as const, label: '3. Thước đo Hài lòng Nhân dân', icon: HeartHandshake },
          { id: 'SELF_EXEMPLAR' as const, label: '4. Tự soi Nêu gương (3 nhóm đối tượng)', icon: ShieldCheck },
          { id: 'SYMPOSIUM_KB' as const, label: '5. Kỷ yếu Chỉ thị 07 & Mô hình Hay TP.HCM', icon: BookOpen },
          { id: 'KGVH_STANDARDS' as const, label: '6. Đánh giá KGVH theo 6 Tiêu chuẩn (CT21)', icon: Layers },
          { id: 'AI_ADVISOR' as const, label: '7. ✨ AI Gợi ý Mô hình học theo Bác', icon: Sparkles },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-bold transition cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 shadow-sm'
                  : 'bg-rose-50/40 text-slate-700 hover:bg-rose-50'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: NHẬT KÝ THỰC HÀNH 6 RÕ */}
      {activeTab === 'TASKS_6_RO' && (
        <div className="space-y-4">
          {/* Strip 6 Rõ + 4 Xin 4 Luôn */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-7 rounded-2xl bg-amber-50/80 border border-amber-200 p-3.5">
              <div className="text-[11px] font-black uppercase tracking-wider text-rose-900 mb-2">
                Phương châm thực thi “6 Rõ” (Kế hoạch 138-KH/TU · TP. Hồ Chí Minh)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SIX_RO_FRAMEWORK.map((item) => (
                  <span
                    key={item.key}
                    title={item.desc}
                    className="px-2.5 py-1 rounded-full bg-white border border-amber-300 text-[11px] font-bold text-amber-950"
                  >
                    ✓ {item.key}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 p-3.5">
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-900 mb-1.5">
                Quy tắc văn hóa công vụ “4 Xin – 4 Luôn”
              </div>
              <div className="text-[11px] text-emerald-950 leading-relaxed">
                <strong>4 Xin:</strong> {FOUR_XIN_FOUR_LUON.fourXin.join(' · ')}
                <br />
                <strong>4 Luôn:</strong> {FOUR_XIN_FOUR_LUON.fourLuon.join(' · ')}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Form Đăng ký */}
          <form
            onSubmit={handleCreateTask}
            className="lg:col-span-5 rounded-3xl border-2 border-amber-300/80 bg-white p-5 sm:p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 text-rose-900">
              <PlusCircle className="w-5 h-5" />
              <h2 className="font-serif text-lg font-black">Đăng Ký Việc Làm Thực Hành “6 Rõ”</h2>
            </div>
            <p className="text-xs text-slate-600">
              Cụ thể hóa Chỉ thị 07 theo nguyên tắc 6 Rõ. Có thể chọn sẵn mẫu từ Tab 5 (Mô hình hay TP.HCM) hoặc tự nhập mới.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Người thực hiện (Rõ người) *</label>
                <input
                  type="text"
                  required
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn An — Đảng viên"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Chi bộ / Đơn vị / Khu phố</label>
                <input
                  type="text"
                  value={taskUnit}
                  onChange={(e) => setTaskUnit(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nhóm trọng tâm Chỉ thị 07</label>
                <select
                  value={taskPillar}
                  onChange={(e) => setTaskPillar(e.target.value as Directive07PracticeTaskDto['pillar'])}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-700"
                >
                  <option value="DOI_MOI">1. Bản lĩnh chính trị, đổi mới, dám nghĩ dám làm</option>
                  <option value="CONG_VU">2. Đạo đức công vụ, kỷ luật thực thi &amp; chống lãng phí</option>
                  <option value="PHUC_VU_DAN">3. Tinh thần phục vụ Nhân dân &amp; An sinh khu phố</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Tên việc làm cụ thể (Rõ việc) *</label>
                <textarea
                  rows={2}
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Ví dụ: Hỗ trợ 20 hộ tiểu thương Chợ Thủ cài đặt thanh toán không tiền mặt & dịch vụ công..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Sản phẩm đầu ra (Rõ sản phẩm)</label>
                  <input
                    type="text"
                    value={taskDeliverable}
                    onChange={(e) => setTaskDeliverable(e.target.value)}
                    placeholder="VD: 20 hộ sử dụng thành thạo"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Thời hạn (Rõ thời gian)</label>
                  <input
                    type="text"
                    value={taskDeadline}
                    onChange={(e) => setTaskDeadline(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
                  />
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Cấp phê duyệt / Đầu mối phối hợp (Rõ thẩm quyền &amp; trách nhiệm)</label>
                <input
                  type="text"
                  value={taskAuthority}
                  onChange={(e) => setTaskAuthority(e.target.value)}
                  placeholder="VD: Chi ủy Chi bộ / Bộ phận Một cửa UBND Phường"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
                />
              </div>

              <button
                type="submit"
                disabled={submittingTask}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 cursor-pointer shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>{submittingTask ? 'Đang đồng bộ...' : 'Đăng Ký & Công Khai Việc Làm Thực Hành'}</span>
              </button>
            </div>
          </form>

          {/* Danh sách việc làm đang thực hiện */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-black text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-rose-700" />
                <span>Bảng Theo Dõi Phần Việc Thực Hành Tại Phường ({tasks.length})</span>
              </h3>
            </div>

            {loading ? (
              <div className="p-8 text-center text-xs text-slate-500 bg-white rounded-2xl border border-slate-200">
                Đang tải nhật ký thực hành từ máy chủ...
              </div>
            ) : (
              <div className="space-y-3">
                {tasks.map((task) => {
                  const pInfo = PILLAR_LABELS[task.pillar] || PILLAR_LABELS.PHUC_VU_DAN;
                  return (
                    <div
                      key={task.id}
                      className="rounded-2xl border border-rose-200/80 bg-white p-4 shadow-xs space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-bold ${pInfo.cls}`}>
                          {pInfo.label}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-black ${
                            task.status === 'HOAN_THANH'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {task.status === 'HOAN_THANH' ? '✓ Hoàn thành 100%' : `Đang thực hiện · ${task.progress}%`}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-serif font-bold text-base text-slate-900 leading-snug">
                          {task.taskTitle}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1">
                          <strong className="text-rose-900">Sản phẩm đầu ra:</strong> {task.deliverable}
                        </p>
                        {task.authority && (
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            <strong className="text-slate-700">Thẩm quyền &amp; phối hợp:</strong> {task.authority}
                          </p>
                        )}
                      </div>

                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            task.status === 'HOAN_THANH' ? 'bg-emerald-600' : 'bg-amber-500'
                          }`}
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
                        <div>
                          <span className="font-bold text-slate-800">{task.fullName}</span> · {task.unit} · Hạn:{' '}
                          <span className="font-semibold text-rose-800">{task.deadline}</span>
                        </div>
                        {task.status !== 'HOAN_THANH' && (
                          <button
                            type="button"
                            onClick={() => void handleStepProgress(task)}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold cursor-pointer"
                          >
                            <TrendingUp className="w-3.5 h-3.5" />
                            <span>Cập nhật +25%</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          </div>
        </div>
      )}

      {/* TAB 2: PHƯƠNG PHÁP HỒ CHÍ MINH TRONG CÔNG VỤ & ĐỜI SỐNG */}
      {activeTab === 'HCM_METHOD' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-amber-50/90 border border-amber-300 p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Điểm mới trọng tâm của Chỉ thị 07-CT/TW:</strong> Chính thức bổ sung yếu tố{' '}
              <strong>"Phương pháp Hồ Chí Minh"</strong>. Hãy thực hành xử lý 05 tình huống công vụ &amp; cơ sở thực tế tại Phường Thủ Dầu Một dưới đây:
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {HCM_METHOD_SCENARIOS.map((sc, sIdx) => {
              const chosen = selectedAnswers[sc.id];
              const isAnswered = chosen !== undefined;
              const isRight = chosen === sc.bestIdx;
              return (
                <div key={sc.id} className="rounded-3xl border border-rose-200 bg-white p-5 shadow-xs space-y-3">
                  <div className="text-[11px] font-black uppercase tracking-wider text-rose-800">
                    Tình huống {sIdx + 1} · {sc.methodTitle}
                  </div>
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">{sc.situation}</p>

                  <div className="space-y-2">
                    {sc.options.map((opt, oIdx) => {
                      const picked = chosen === oIdx;
                      const correctOpt = oIdx === sc.bestIdx;
                      let cls = 'border-slate-200 bg-slate-50/70 hover:border-rose-300 text-slate-800';
                      if (isAnswered) {
                        if (correctOpt) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                        else if (picked) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => setSelectedAnswers((prev) => ({ ...prev, [sc.id]: oIdx }))}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs transition cursor-pointer ${cls}`}
                        >
                          {String.fromCharCode(65 + oIdx)}. {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`p-3 rounded-xl text-xs leading-relaxed border ${
                        isRight
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <strong>{isRight ? '✓ Chính xác! ' : '💡 Gợi ý phương pháp Bác Hồ: '}</strong>
                      {sc.lesson}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: THƯỚC ĐO SỰ HÀI LÒNG CỦA NHÂN DÂN */}
      {activeTab === 'CITIZEN_MEASURE' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSubmitSatisfaction}
            className="lg:col-span-5 rounded-3xl border-2 border-emerald-300/80 bg-white p-5 sm:p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 text-emerald-900">
              <HeartHandshake className="w-5 h-5" />
              <h2 className="font-serif text-lg font-black">Đánh Giá Sự Hài Lòng Của Nhân Dân</h2>
            </div>
            <p className="text-xs text-slate-600">
              Chỉ thị 07 lấy sự hài lòng và niềm tin của Nhân dân làm thước đo kết quả thực thi công vụ tại Phường Thủ Dầu Một, TP. Hồ Chí Minh.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Mức độ hài lòng của cô/chú/anh/chị</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setCitizenRating(star)}
                      className={`p-2 rounded-xl border cursor-pointer transition ${
                        star <= citizenRating
                          ? 'bg-amber-100 border-amber-400 text-amber-600'
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}
                    >
                      <Star className={`w-5 h-5 ${star <= citizenRating ? 'fill-amber-400' : ''}`} />
                    </button>
                  ))}
                  <span className="font-black text-amber-800 ml-1">{citizenRating}/5 sao</span>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Lĩnh vực đánh giá</label>
                <select
                  value={citizenCategory}
                  onChange={(e) => setCitizenCategory(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white"
                >
                  <option>Thái độ phục vụ hành chính công</option>
                  <option>Không gian văn hóa &amp; Đô thị văn minh</option>
                  <option>Công tác an sinh &amp; Chăm lo khu phố</option>
                  <option>Chuyển đổi số &amp; Tiếp nhận phản ánh</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Họ tên (không bắt buộc)</label>
                  <input
                    type="text"
                    value={citizenName}
                    onChange={(e) => setCitizenName(e.target.value)}
                    placeholder="Cô/Chú/Anh/Chị..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Khu phố</label>
                  <input
                    type="text"
                    value={citizenArea}
                    onChange={(e) => setCitizenArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Góp ý / Ghi nhận thực tế *</label>
                <textarea
                  rows={3}
                  required
                  value={citizenComment}
                  onChange={(e) => setCitizenComment(e.target.value)}
                  placeholder="Chia sẻ trải nghiệm thực tế hoặc đề xuất để Phường phục vụ Nhân dân tốt hơn..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <button
                type="submit"
                disabled={submittingFeedback}
                className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs cursor-pointer shadow-sm"
              >
                {submittingFeedback ? 'Đang gửi...' : 'Gửi Đánh Giá Hài Lòng'}
              </button>
            </div>
          </form>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <div>
                <div className="text-xs text-emerald-200 font-bold uppercase">Chỉ số Hài lòng Nhân dân Phường Thủ Dầu Một</div>
                <div className="text-3xl font-black mt-1">
                  {avgSatisfaction} / 5.0 <span className="text-amber-300">★★★★★</span>
                </div>
              </div>
              <div className="text-xs text-emerald-100">
                Tổng hợp từ <strong>{feedbacks.length}</strong> lượt đánh giá công khai &amp; minh bạch
              </div>
            </div>

            <div className="space-y-3">
              {feedbacks.map((fb) => (
                <div key={fb.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-bold text-slate-900">
                      {fb.citizenName} <span className="font-normal text-slate-500">· {fb.area}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-black">
                      {fb.rating}/5 ★
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-700">{fb.category}</div>
                  <p className="text-xs text-slate-700 italic">"{fb.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: TỰ SOI TRÁCH NHIỆM NÊU GƯƠNG 3 NHÓM ĐỐI TƯỢNG */}
      {activeTab === 'SELF_EXEMPLAR' && (
        <div className="max-w-4xl mx-auto rounded-3xl border border-rose-200 bg-white p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-serif text-xl font-black text-slate-900">
                Tự Soi Trách Nhiệm Nêu Gương Theo Chỉ Thị 07-CT/TW &amp; Quy Định 144
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Chọn đúng vai trò của bạn để tự đánh giá mức độ thực hành hằng tuần và lưu vào hồ sơ báo cáo Chi bộ.
              </p>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-rose-50 border border-rose-200 text-center">
              <div className="text-2xl font-black text-rose-800">{roleScore}/100</div>
              <div className="text-[10px] font-bold text-slate-600 uppercase">Điểm thực hành</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['LEADER', 'CADRE', 'CITIZEN'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedRole(r)}
                className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition flex items-center gap-1.5 ${
                  selectedRole === r
                    ? 'bg-rose-800 text-amber-200 shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>{ROLE_CHECKLISTS[r].title}</span>
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950 font-medium">
            {roleConfig.subtitle}
          </div>

          <div className="space-y-2.5">
            {roleConfig.items.map((item, idx) => {
              const key = `${selectedRole}-${idx}`;
              const checked = Boolean(checkedItems[key]);
              return (
                <label
                  key={key}
                  className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer transition ${
                    checked ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setCheckedItems((prev) => ({ ...prev, [key]: e.target.checked }))}
                    className="mt-0.5 w-4 h-4 accent-emerald-700"
                  />
                  <span className="text-xs sm:text-sm text-slate-800 leading-relaxed">{item}</span>
                </label>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
            <input
              type="text"
              value={selfName}
              onChange={(e) => setSelfName(e.target.value)}
              placeholder="Họ và tên người tự đánh giá"
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <input
              type="text"
              value={selfUnit}
              onChange={(e) => setSelfUnit(e.target.value)}
              placeholder="Chi bộ / Đơn vị / Khu phố"
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <button
              type="button"
              disabled={savingSelf}
              onClick={() => void handleSaveSelfEval()}
              className="py-2 px-4 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Award className="w-4 h-4" />
              <span>{savingSelf ? 'Đang lưu...' : 'Lưu Kết Quả Tự Soi'}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: TỦ SÁCH KỶ YẾU KHOA HỌC CHỈ THỊ 07 & NGÂN HÀNG MÔ HÌNH HAY TP.HCM */}
      {activeTab === 'SYMPOSIUM_KB' && (
        <div className="space-y-6">
          {/* Header Kỷ yếu */}
          <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-rose-50 border border-amber-300/80 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5 max-w-4xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-900 text-amber-200 text-[11px] font-black uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Tư liệu chính thống · {SYMPOSIUM_META.publishedDate}</span>
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-black text-rose-950 leading-snug">
                  {SYMPOSIUM_META.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong>Đơn vị chủ trì:</strong> {SYMPOSIUM_META.organizer}. {SYMPOSIUM_META.summary}
                </p>
              </div>
            </div>

            {/* Hệ thống 6 văn bản chỉ đạo 2024 - 2026 */}
            <div className="pt-2 border-t border-amber-200/80">
              <div className="text-[11px] font-black uppercase tracking-wider text-rose-900 mb-2.5 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>Hệ thống Văn bản Chỉ đạo Chính thống (2024 – 2026)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {DIRECTIVE_07_OFFICIAL_DOCS.map((doc) => (
                  <div key={doc.id} className="rounded-2xl bg-white border border-amber-200 p-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-rose-900">{doc.code}</span>
                      <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-950">
                        {doc.date}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-slate-800">{doc.issuer}</div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{doc.corePoint}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bộ lọc & Tìm kiếm */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-rose-200/80">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'ALL' as const, label: 'Tất cả tư liệu' },
                { id: 'MODELS' as const, label: `Mô hình hay TP.HCM (${SYMPOSIUM_BEST_MODELS.length})` },
                { id: 'PHAN_1' as const, label: 'Phần I · Công vụ & Nêu gương' },
                { id: 'PHAN_2' as const, label: 'Phần II · KGVH Hồ Chí Minh' },
                { id: 'PHAN_3' as const, label: 'Phần III · Kinh nghiệm cơ sở' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSymposiumFilter(f.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                    symposiumFilter === f.id
                      ? 'bg-rose-900 text-amber-200'
                      : 'bg-slate-100 text-slate-700 hover:bg-rose-50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[230px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={symposiumSearch}
                onChange={(e) => setSymposiumSearch(e.target.value)}
                placeholder="Tìm tham luận, mô hình, đơn vị..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-700"
              />
            </div>
          </div>

          {/* Ngân hàng Mô hình Hay TP.HCM (áp dụng 1 chạm vào 6 Rõ) */}
          {filteredBestModels.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-black text-rose-950 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-600" />
                  <span>Ngân Hàng Mô Hình Hay Từ Thực Tiễn TP.HCM ({filteredBestModels.length})</span>
                </h3>
                <span className="text-[11px] font-semibold text-slate-500">
                  Bấm “Áp dụng vào Phiếu 6 Rõ” để triển khai ngay tại Phường Thủ Dầu Một
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredBestModels.map((model) => {
                  const pInfo = PILLAR_LABELS[model.pillar];
                  return (
                    <div
                      key={model.id}
                      className="rounded-3xl border border-amber-200 bg-white p-5 shadow-xs flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-bold ${pInfo.cls}`}>
                            {pInfo.label}
                          </span>
                          <span className="text-[10.5px] font-semibold text-slate-500">{model.originUnit}</span>
                        </div>
                        <h4 className="font-serif text-base font-black text-slate-900">{model.name}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{model.description}</p>
                        <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-2.5 text-[11px] text-emerald-950">
                          <strong>Vận dụng tại Phường Thủ Dầu Một:</strong> {model.thuDauMotAdaptation}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleApplyBestModel(model)}
                        className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:brightness-110 cursor-pointer transition"
                      >
                        <Wand2 className="w-3.5 h-3.5" />
                        <span>Áp dụng mô hình này vào Phiếu Thực Hành 6 Rõ</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Danh sách Tham luận Kỷ yếu 3 Phần */}
          {filteredSymposiumPapers.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-black text-rose-950 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-rose-800" />
                <span>Tuyển Tập Tham Luận Khoa Học Kỷ Yếu Chỉ Thị 07 ({filteredSymposiumPapers.length})</span>
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredSymposiumPapers.map((paper) => {
                  const isSpeaking = speakingId === paper.id;
                  return (
                    <article
                      key={paper.id}
                      className="rounded-3xl border border-rose-200/80 bg-white p-5 shadow-xs space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[10.5px] font-black">
                            {paper.partLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleToggleSpeech(
                                paper.id,
                                `${paper.title}. Đơn vị: ${paper.authorUnit}. ${paper.summary} Giải pháp trọng tâm: ${paper.keySolutions.join('. ')}. ${paper.keyQuote}`
                              )
                            }
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                              isSpeaking
                                ? 'bg-rose-800 text-amber-200'
                                : 'bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100'
                            }`}
                          >
                            {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                            <span>{isSpeaking ? 'Dừng đọc' : 'Nghe tóm tắt'}</span>
                          </button>
                        </div>

                        <h4 className="font-serif text-base font-black text-slate-900 leading-snug">
                          {paper.title}
                        </h4>
                        <div className="text-[11px] font-bold text-rose-800">{paper.authorUnit}</div>
                        <p className="text-xs text-slate-600 leading-relaxed">{paper.summary}</p>

                        <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                          {paper.keySolutions.map((sol, idx) => (
                            <li key={idx}>{sol}</li>
                          ))}
                        </ul>
                      </div>

                      <blockquote className="rounded-xl bg-amber-50/70 border-l-4 border-rose-800 px-3 py-2 text-xs italic text-rose-950">
                        “{paper.keyQuote}”
                      </blockquote>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {filteredBestModels.length === 0 && filteredSymposiumPapers.length === 0 && (
            <div className="p-8 text-center text-xs text-slate-500 bg-white rounded-2xl border border-slate-200">
              Không tìm thấy tham luận hoặc mô hình phù hợp với từ khóa “{symposiumSearch}”.
            </div>
          )}
        </div>
      )}

      {/* TAB 6: TỰ ĐÁNH GIÁ CHẤT LƯỢNG KGVH THEO 6 TIÊU CHUẨN (CHỈ THỊ 21-CT/TU) */}
      {activeTab === 'KGVH_STANDARDS' && (
        <div className="max-w-5xl mx-auto space-y-5">
          <div className="rounded-3xl border border-amber-300 bg-white p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="space-y-1 max-w-2xl">
                <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[11px] font-black uppercase">
                  Chỉ thị số 21-CT/TU (22/8/2026) · Triết lý “Thấm sâu”
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-black text-slate-900">
                  Tự Đánh Giá Chất Lượng Không Gian Văn Hóa Hồ Chí Minh Theo 6 Tiêu Chuẩn
                </h2>
                <p className="text-xs text-slate-600">
                  Bộ công cụ tự chấm điểm thực chất cho KGVH tại các Khu phố, Trường học, Cơ sở tôn giáo và Cơ quan Phường Thủ Dầu Một, TP. Hồ Chí Minh.
                </p>
              </div>
              <div className="px-5 py-3 rounded-2xl bg-gradient-to-br from-[#751D2C] to-[#9B283A] text-center text-white shadow-sm">
                <div className="text-3xl font-black text-amber-300">{kgvhScore}/100</div>
                <div className="text-[10.5px] font-bold text-rose-100 uppercase">Điểm chuẩn KGVH</div>
              </div>
            </div>

            {/* 3-Step Thấm sâu meter: Tri -> Tình -> Hành */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { key: 'TRI' as const, label: 'Tầng 1 · TRI (Hiểu sâu sắc)', val: stageProgress.TRI, bar: 'bg-indigo-600' },
                { key: 'TINH' as const, label: 'Tầng 2 · TÌNH (Chạm cảm xúc)', val: stageProgress.TINH, bar: 'bg-amber-500' },
                { key: 'HANH' as const, label: 'Tầng 3 · HÀNH (Chuyển hành động)', val: stageProgress.HANH, bar: 'bg-emerald-600' },
              ].map((st) => (
                <div key={st.key} className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>{st.label}</span>
                    <span className="text-rose-900">{st.val}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div className={`h-full transition-all duration-500 ${st.bar}`} style={{ width: `${st.val}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* 6 Standards Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {KGVH_SIX_STANDARDS.map((std) => (
                <div key={std.id} className="rounded-2xl border border-rose-200/80 bg-rose-50/20 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase text-rose-900">{std.code}</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[10px] font-bold">
                      {std.thamSauLabel}
                    </span>
                  </div>
                  <h3 className="font-serif text-sm font-black text-slate-900">{std.title}</h3>
                  <p className="text-[11.5px] text-slate-600">{std.description}</p>
                  <div className="space-y-2 pt-1">
                    {std.indicators.map((ind, idx) => {
                      const key = `${std.id}-${idx}`;
                      const checked = Boolean(kgvhChecked[key]);
                      return (
                        <label
                          key={key}
                          className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                            checked
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => setKgvhChecked((prev) => ({ ...prev, [key]: e.target.checked }))}
                            className="mt-0.5 w-4 h-4 accent-emerald-700 shrink-0"
                          />
                          <span className="leading-relaxed">{ind}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Save Assessment */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100">
              <input
                type="text"
                value={kgvhSpaceName}
                onChange={(e) => setKgvhSpaceName(e.target.value)}
                placeholder="Tên Không gian Văn hóa HCM được đánh giá"
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <input
                type="text"
                value={kgvhEvaluator}
                onChange={(e) => setKgvhEvaluator(e.target.value)}
                placeholder="Họ tên người đánh giá / Tổ kiểm tra"
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <button
                type="button"
                disabled={savingKgvh}
                onClick={() => void handleSaveKgvhAssessment()}
                className="py-2 px-4 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Award className="w-4 h-4" />
                <span>{savingKgvh ? 'Đang lưu...' : 'Lưu Kết Quả Đánh Giá 6 Tiêu Chuẩn'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: TRỢ LÝ AI GỢI Ý MÔ HÌNH HỌC TẬP & THỰC HÀNH THEO BÁC */}
      {activeTab === 'AI_ADVISOR' && (
        <HcmAiModelAdvisor onApplyToPractice6Ro={handleApplyAiSuggestedModel} />
      )}

      {/* KHO VĂN KIỆN TÓM TẮT 1 TRANG & 06 BIỂU MẪU THỰC HÀNH CHUẨN (.DOC / IN A4) */}
      <section className="rounded-3xl border border-amber-300/80 bg-gradient-to-br from-[#FFFDF8] via-white to-amber-50/40 p-5 sm:p-6 shadow-sm space-y-5 mt-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 pb-3">
          <div>
            <span className="text-[10.5px] font-black uppercase tracking-wider text-rose-800 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md">
              Tài liệu Thực hành Chi bộ &amp; Khu phố
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-black text-rose-950 mt-1">
              Tóm Tắt 1 Trang Văn Kiện &amp; 06 Biểu Mẫu Thực Hành Tải Ngay (.doc / In A4)
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Chuẩn thể thức Đảng bộ Phường Thủ Dầu Một
          </span>
        </div>

        {/* 4 Tóm tắt 1 trang dễ nhớ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {DIRECTIVE_ONE_PAGE_SUMMARIES.map((doc) => (
            <div
              key={doc.id}
              className="rounded-2xl border border-amber-200 bg-white p-4 space-y-2 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-rose-900 text-amber-200 text-[10.5px] font-black">
                  {doc.code}
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  {doc.issuer} · {doc.date}
                </span>
              </div>
              <h4 className="font-serif text-sm font-black text-slate-900 leading-snug">
                {doc.title}
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">{doc.coreMessage}</p>
              <ul className="space-y-1 text-[11px] text-slate-700 pt-1">
                {doc.keyPillars.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-rose-700 font-bold">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="text-[11px] text-emerald-900 bg-emerald-50/80 border border-emerald-200 rounded-xl px-2.5 py-1.5">
                <strong>Vận dụng tại Phường Thủ Dầu Một:</strong> {doc.localApplication}
              </div>
            </div>
          ))}
        </div>

        {/* 06 Biểu mẫu chuẩn xuất Word (.doc) / In A4 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PRACTICE_DOCUMENT_TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              className="rounded-2xl border border-slate-200 bg-white hover:border-amber-400 p-4 flex flex-col justify-between gap-3 transition shadow-2xs"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-950">
                    {tpl.code}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500">{tpl.categoryLabel}</span>
                </div>
                <h4 className="font-serif text-sm font-black text-rose-950 leading-snug">
                  {tpl.title}
                </h4>
                <p className="text-[11.5px] text-slate-600 leading-relaxed">{tpl.summary}</p>
                <div className="text-[10.5px] text-slate-500">
                  <strong>Đối tượng:</strong> {tpl.targetAudience}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => downloadTemplateAsWordDoc(tpl)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-900 hover:bg-rose-800 text-amber-100 text-xs font-bold cursor-pointer transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải Word (.doc)</span>
                </button>
                <button
                  type="button"
                  onClick={() => printTemplateA4(tpl)}
                  className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold cursor-pointer transition"
                  title="Xem & In chuẩn khổ A4"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>In A4</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
