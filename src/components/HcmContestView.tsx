import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Edit,
  Eye,
  FileCheck,
  FileSpreadsheet,
  FileText,
  Flag,
  HelpCircle,
  Medal,
  Play,
  Plus,
  Printer,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  Share2,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trophy,
  Upload,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  ContestBracket,
  ContestConfig,
  ContestQuestion,
  ContestSubmission,
  UnitInfo,
  CATEGORY_LABELS,
  CONTEST_BRACKETS,
  DEFAULT_CONTEST_CONFIG,
  DEFAULT_CONTEST_QUESTIONS,
  DEFAULT_UNITS,
  contestStorage,
} from '../data/hcmContestData';
import { hcmSfx } from '../services/hcmSoundEffects';
import { fetchCommunitySummary, syncContestSubmission } from '../services/communitySyncService';
import { emitLucianToast } from './LucianToastAndProgress';

export const HcmContestView: React.FC<{ onBackToFoyer?: () => void }> = ({ onBackToFoyer }) => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'EXAM' | 'LEADERBOARD' | 'STUDY_GUIDE' | 'ADMIN'>('EXAM');

  // Contest configuration & questions state
  const [config, setConfig] = useState<ContestConfig>(() => contestStorage.getConfig());
  const [questions, setQuestions] = useState<ContestQuestion[]>(() => contestStorage.getQuestions());
  const [submissions, setSubmissions] = useState<ContestSubmission[]>(() => contestStorage.getSubmissions());
  const [units, setUnits] = useState<UnitInfo[]>(() => contestStorage.getUnits());
  const [syncingLeaderboard, setSyncingLeaderboard] = useState(false);
  const [cloudSyncedCount, setCloudSyncedCount] = useState(0);

  const syncLeaderboardFromServer = async () => {
    setSyncingLeaderboard(true);
    try {
      const summary = await fetchCommunitySummary();
      if (summary?.contest?.length) {
        setCloudSyncedCount(summary.contest.length);
        setSubmissions((prev) => {
          const existingKeys = new Set(prev.map((s) => `${s.fullName}|${s.unitName}|${s.score}|${s.submittedAt.slice(0, 16)}`));
          const merged = [...prev];
          for (const remote of summary.contest) {
            const key = `${remote.fullName}|${remote.unit}|${remote.score}|${String(remote.submittedAt || '').slice(0, 16)}`;
            if (!existingKeys.has(key)) {
              const matchedUnit = units.find((u) => u.name.toLowerCase() === String(remote.unit || '').toLowerCase());
              const totalQ = Math.max(remote.totalQuestions || 20, 1);
              const pct = Math.round(((remote.score || 0) / totalQ) * 100);
              merged.push({
                id: `cloud_${remote.id}`,
                fullName: remote.fullName || 'Thí sinh Phường Thủ Dầu Một',
                unitId: matchedUnit?.id || 'unit_khac',
                unitName: remote.unit || 'Phường Thủ Dầu Một',
                roleTitle: 'Cán bộ / Đảng viên / Nhân dân',
                phone: '',
                submittedAt: remote.submittedAt || new Date().toISOString(),
                score: remote.score || 0,
                totalQuestions: totalQ,
                scorePercent: pct,
                timeSpentSeconds: remote.durationSeconds || 120,
                answers: {},
                passed: pct >= config.passingScorePercent,
                certificateCode: `HCM-SYNC-${String(remote.id).slice(-5).toUpperCase()}`,
              });
              existingKeys.add(key);
            }
          }
          return merged.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
        });
      }
    } finally {
      setSyncingLeaderboard(false);
    }
  };

  useEffect(() => {
    void syncLeaderboardFromServer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ==========================================
  // PHÒNG THI (EXAM STATE)
  // ==========================================
  const [examStep, setExamStep] = useState<'REGISTER' | 'TESTING' | 'RESULT'>('REGISTER');

  // Thông tin thí sinh
  const [candidateBracket, setCandidateBracket] = useState<ContestBracket>('CAN_BO');
  const [candidateName, setCandidateName] = useState('');
  const [candidateUnitId, setCandidateUnitId] = useState(DEFAULT_UNITS[0].id);
  const [candidateCustomUnit, setCandidateCustomUnit] = useState('');
  const [candidateRole, setCandidateRole] = useState('Đảng viên');
  const [candidatePhone, setCandidatePhone] = useState('');
  const [leaderboardBracketFilter, setLeaderboardBracketFilter] = useState<'ALL' | ContestBracket>('ALL');

  // Đề thi hiện tại
  const [activeQuestions, setActiveQuestions] = useState<ContestQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(config.durationMinutes * 60);
  const [timerActive, setTimerActive] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  // Kết quả bài thi vừa làm
  const [latestSubmission, setLatestSubmission] = useState<ContestSubmission | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  // Lắng nghe phím Escape để đóng modal chứng nhận hoặc xác nhận nộp bài
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showCertificateModal) setShowCertificateModal(false);
        if (showSubmitConfirm) setShowSubmitConfirm(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showCertificateModal, showSubmitConfirm]);

  // Countdown timer effect
  useEffect(() => {
    let timer: any = null;
    if (timerActive && timeLeftSeconds > 0) {
      timer = setInterval(() => {
        setTimeLeftSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setTimerActive(false);
            handleAutoSubmit();
            return 0;
          }
          if (prev === 180) {
            // Cảnh báo 3 phút cuối
            hcmSfx.playAlert();
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [timerActive, timeLeftSeconds]);

  // Bắt đầu thi
  const handleStartExam = () => {
    if (!candidateName.trim()) {
      emitLucianToast('Vui lòng nhập Họ và tên thí sinh trước khi vào phòng thi.', 'warning');
      return;
    }
    hcmSfx.playFanfare();

    // Lựa chọn ngẫu nhiên các câu hỏi ưu tiên theo Bảng thi đã chọn
    const bracketMeta = CONTEST_BRACKETS.find((b) => b.id === candidateBracket) || CONTEST_BRACKETS[0];
    const targetCount = Math.min(config.totalQuestionsPerAttempt, questions.length);
    const preferred = questions
      .filter(
        (q) =>
          bracketMeta.preferredCategories.includes(q.category) &&
          bracketMeta.preferredDifficulties.includes(q.difficulty)
      )
      .sort(() => Math.random() - 0.5);
    const preferredIds = new Set(preferred.map((q) => q.id));
    const secondary = questions
      .filter((q) => !preferredIds.has(q.id) && bracketMeta.preferredCategories.includes(q.category))
      .sort(() => Math.random() - 0.5);
    const secondaryIds = new Set(secondary.map((q) => q.id));
    const others = questions
      .filter((q) => !preferredIds.has(q.id) && !secondaryIds.has(q.id))
      .sort(() => Math.random() - 0.5);
    const selected = [...preferred, ...secondary, ...others].slice(0, targetCount).sort(() => Math.random() - 0.5);

    setActiveQuestions(selected);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions({});
    setTimeLeftSeconds(config.durationMinutes * 60);
    setTimerActive(true);
    setExamStep('TESTING');
  };

  // Chọn đáp án
  const handleSelectOption = (qIndex: number, optIndex: number) => {
    hcmSfx.playClick(600);
    setSelectedAnswers((prev) => ({
      ...prev,
      [qIndex]: optIndex,
    }));
  };

  // Gắn cờ xem lại
  const toggleFlag = (index: number) => {
    hcmSfx.playClick(750);
    setFlaggedQuestions((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Nộp bài
  const handleSubmitExam = () => {
    setShowSubmitConfirm(false);
    setTimerActive(false);

    // Tính điểm
    let correctCount = 0;
    activeQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correctCount += 1;
      }
    });

    const totalQ = activeQuestions.length;
    const scorePct = Math.round((correctCount / totalQ) * 100);
    const passed = scorePct >= config.passingScorePercent;
    const timeSpent = config.durationMinutes * 60 - timeLeftSeconds;

    const unitObj = units.find((u) => u.id === candidateUnitId);
    const finalUnitName =
      candidateUnitId === 'unit_khac' && candidateCustomUnit.trim()
        ? candidateCustomUnit.trim()
        : unitObj?.name || 'Đảng viên Phường Thủ Dầu Một';

    const certCode = `HCM-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    const submission: ContestSubmission = {
      id: `sub_${Date.now()}`,
      fullName: candidateName.trim(),
      unitId: candidateUnitId,
      unitName: finalUnitName,
      roleTitle: candidateRole,
      bracket: candidateBracket,
      phone: candidatePhone.trim(),
      submittedAt: new Date().toISOString(),
      score: correctCount,
      totalQuestions: totalQ,
      scorePercent: scorePct,
      timeSpentSeconds: timeSpent,
      answers: selectedAnswers,
      passed,
      certificateCode: certCode,
    };

    void syncContestSubmission({
      fullName: submission.fullName,
      unit: submission.unitName,
      score: submission.score,
      totalQuestions: submission.totalQuestions,
      durationSeconds: submission.timeSpentSeconds,
    });

    const updatedList = contestStorage.saveSubmission(submission);
    setSubmissions(updatedList);
    setLatestSubmission(submission);
    setExamStep('RESULT');

    if (passed) {
      hcmSfx.playTrophy();
    } else {
      hcmSfx.playNotice();
    }
  };

  const handleAutoSubmit = () => {
    emitLucianToast('Đã hết thời gian làm bài! Hệ thống đang tự động nộp bài thi của bạn.', 'info');
    handleSubmitExam();
  };

  // Định dạng thời gian đếm ngược
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // ==========================================
  // THỐNG KÊ & BẢNG XẾP HẠNG
  // ==========================================
  const [filterUnitId, setFilterUnitId] = useState<string>('ALL');
  const [searchCandidate, setSearchCandidate] = useState('');

  const matchesBracket = (s: ContestSubmission, filter: 'ALL' | ContestBracket) => {
    if (filter === 'ALL') return true;
    if (s.bracket) return s.bracket === filter;
    const role = (s.roleTitle || '').toLowerCase();
    if (filter === 'DOAN_VIEN') return role.includes('đoàn viên') || role.includes('thanh niên');
    if (filter === 'HOC_SINH') return role.includes('học sinh') || role.includes('thiếu nhi') || role.includes('giáo viên');
    return !role.includes('đoàn viên') && !role.includes('học sinh');
  };

  // Thống kê theo Chi bộ (lọc theo Bảng thi nếu đang chọn)
  const unitStats = useMemo(() => {
    const scopedSubs = submissions.filter((s) => matchesBracket(s, leaderboardBracketFilter));
    return units.map((unit) => {
      const unitSubs = scopedSubs.filter((s) => s.unitId === unit.id || s.unitName === unit.name);
      const participantCount = unitSubs.length;
      const totalScore = unitSubs.reduce((acc, cur) => acc + cur.scorePercent, 0);
      const avgScore = participantCount > 0 ? Math.round(totalScore / participantCount) : 0;
      const passedCount = unitSubs.filter((s) => s.passed).length;
      const participationRate = Math.min(Math.round((participantCount / Math.max(unit.totalMembers, 1)) * 100), 100);

      return {
        ...unit,
        participantCount,
        avgScore,
        passedCount,
        participationRate,
      };
    }).sort((a, b) => b.avgScore - a.avgScore || b.participantCount - a.participantCount);
  }, [units, submissions, leaderboardBracketFilter]);

  // Lọc danh sách bài thi cá nhân
  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      const matchBracket = matchesBracket(s, leaderboardBracketFilter);
      const matchUnit = filterUnitId === 'ALL' || s.unitId === filterUnitId;
      const matchName =
        !searchCandidate.trim() ||
        s.fullName.toLowerCase().includes(searchCandidate.toLowerCase()) ||
        s.unitName.toLowerCase().includes(searchCandidate.toLowerCase());
      return matchBracket && matchUnit && matchName;
    });
  }, [submissions, leaderboardBracketFilter, filterUnitId, searchCandidate]);

  // Xuất file CSV danh sách kết quả
  const handleExportCSV = () => {
    const headers = ['Mã bài thi', 'Họ và tên', 'Chi bộ / Đơn vị', 'Chức vụ', 'Điểm số', 'Tổng câu', 'Tỷ lệ %', 'Thời gian làm bài', 'Thời điểm nộp', 'Xếp loại', 'Mã chứng nhận'];
    const rows = filteredSubmissions.map((s) => [
      s.id,
      `"${s.fullName}"`,
      `"${s.unitName}"`,
      `"${s.roleTitle}"`,
      s.score,
      s.totalQuestions,
      `${s.scorePercent}%`,
      `${Math.floor(s.timeSpentSeconds / 60)}p${s.timeSpentSeconds % 60}s`,
      new Date(s.submittedAt).toLocaleString('vi-VN'),
      s.passed ? 'Đạt' : 'Chưa đạt',
      s.certificateCode,
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Ket_qua_Hoi_thi_Bac_Ho_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ==========================================
  // QUẢN TRỊ ĐỀ THI & CÀI ĐẶT (ADMIN STATE)
  // ==========================================
  const [adminTab, setAdminTab] = useState<'CONFIG' | 'QUESTIONS' | 'UPLOAD'>('QUESTIONS');
  const [editingQuestion, setEditingQuestion] = useState<ContestQuestion | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [questionSearch, setQuestionSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  // Form thêm / sửa câu hỏi
  const [formQuestion, setFormQuestion] = useState<ContestQuestion>({
    id: '',
    question: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    explanation: '',
    category: 'ORIGIN',
    difficulty: 'EASY',
  });

  // Batch upload state
  const [uploadText, setUploadText] = useState('');
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);

  // Lưu câu hỏi mới hoặc chỉnh sửa
  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formQuestion.question.trim() || formQuestion.options.some((o) => !o.trim())) {
      alert('Vui lòng điền đầy đủ nội dung câu hỏi và 4 đáp án!');
      return;
    }

    let updatedQuestions: ContestQuestion[];
    if (editingQuestion) {
      updatedQuestions = questions.map((q) => (q.id === editingQuestion.id ? formQuestion : q));
    } else {
      const newQ = { ...formQuestion, id: `q_custom_${Date.now()}` };
      updatedQuestions = [newQ, ...questions];
    }

    setQuestions(updatedQuestions);
    contestStorage.saveQuestions(updatedQuestions);
    setEditingQuestion(null);
    setIsAddingNew(false);
    hcmSfx.playSave();
    alert('Đã lưu câu hỏi thành công vào Ngân hàng đề thi!');
  };

  // Xóa câu hỏi
  const handleDeleteQuestion = (id: string) => {
    if (window.confirm('Đồng chí có chắc chắn muốn xóa câu hỏi này khỏi Ngân hàng đề thi?')) {
      const updated = questions.filter((q) => q.id !== id);
      setQuestions(updated);
      contestStorage.saveQuestions(updated);
      hcmSfx.playTrash();
    }
  };

  // Khôi phục ngân hàng câu hỏi mặc định
  const handleResetQuestions = () => {
    if (window.confirm('Khôi phục lại toàn bộ ngân hàng câu hỏi chuẩn của Đảng bộ phường?')) {
      const reset = contestStorage.resetQuestions();
      setQuestions(reset);
      hcmSfx.playNotice();
      alert('Đã khôi phục ngân hàng câu hỏi chuẩn xác lịch sử!');
    }
  };

  // Parse upload văn bản câu hỏi
  const handleProcessUploadText = () => {
    if (!uploadText.trim()) {
      alert('Vui lòng dán nội dung danh sách câu hỏi!');
      return;
    }

    try {
      // Hỗ trợ cả định dạng JSON hoặc dạng text phân dòng
      if (uploadText.trim().startsWith('[') || uploadText.trim().startsWith('{')) {
        const parsed = JSON.parse(uploadText);
        const list = Array.isArray(parsed) ? parsed : [parsed];
        const validQuestions: ContestQuestion[] = list.map((item, idx) => ({
          id: `q_import_${Date.now()}_${idx}`,
          question: item.question || item.cau_hoi || 'Câu hỏi chưa có tiêu đề',
          options: item.options || [item.a, item.b, item.c, item.d],
          correctIndex: Number(item.correctIndex ?? item.dap_an_dung ?? 0),
          explanation: item.explanation || item.giai_thich || 'Nguồn đối chiếu: Hồ Chí Minh Toàn tập',
          category: item.category || 'IDEOLOGY_144',
          difficulty: item.difficulty || 'MEDIUM',
        }));

        const combined = [...validQuestions, ...questions];
        setQuestions(combined);
        contestStorage.saveQuestions(combined);
        setUploadFeedback(`Nhập thành công ${validQuestions.length} câu hỏi mới vào ngân hàng đề thi!`);
        setUploadText('');
        hcmSfx.playTrophy();
        return;
      }

      // Xử lý định dạng Text phân cách bởi "Câu [số]:" hoặc "###"
      const blocks = uploadText.split(/(?:Câu\s+\d+:|###)/i).filter((b) => b.trim().length > 10);
      const imported: ContestQuestion[] = [];

      blocks.forEach((block, idx) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        if (lines.length >= 5) {
          const qText = lines[0];
          const opts: [string, string, string, string] = [
            lines[1].replace(/^[A-Da-d][\.\:\)]\s*/, ''),
            lines[2].replace(/^[A-Da-d][\.\:\)]\s*/, ''),
            lines[3].replace(/^[A-Da-d][\.\:\)]\s*/, ''),
            lines[4].replace(/^[A-Da-d][\.\:\)]\s*/, ''),
          ];

          imported.push({
            id: `q_text_${Date.now()}_${idx}`,
            question: qText,
            options: opts,
            correctIndex: 0,
            explanation: 'Nguồn tài liệu: Đảng bộ Phường Thủ Dầu Một biên soạn',
            category: 'IDEOLOGY_144',
            difficulty: 'MEDIUM',
          });
        }
      });

      if (imported.length > 0) {
        const combined = [...imported, ...questions];
        setQuestions(combined);
        contestStorage.saveQuestions(combined);
        setUploadFeedback(`Đã nhận diện và thêm ${imported.length} câu hỏi mới vào ngân hàng đề thi!`);
        setUploadText('');
        hcmSfx.playTrophy();
      } else {
        alert('Không nhận diện được cấu trúc câu hỏi. Hãy sử dụng mẫu JSON hoặc format Câu 1:, A., B., C., D.');
      }
    } catch (e: any) {
      alert(`Lỗi xử lý dữ liệu: ${e.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfaf7] text-slate-800 pb-20 font-sans selection:bg-amber-200">
      {/* =========================================================================
          BANNER TIÊU ĐỀ HỘI THI TRỰC TUYẾN
          ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#6b1422] via-[#881337] to-[#4c0519] text-white py-10 px-4 sm:px-8 border-b-4 border-amber-400 shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(#fde047_1px,transparent_1px)] opacity-10 [background-size:24px_24px] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-200 text-xs font-bold tracking-wide">
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>HỘI THI TRỰC TUYẾN NĂM 2026 · ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-black text-amber-100 tracking-tight drop-shadow-md">
              HỒ CHÍ MINH - SÁNG MÃI TÊN NGƯỜI
            </h1>
            <p className="text-sm sm:text-base text-rose-100 max-w-2xl font-medium leading-relaxed">
              Hội thi trắc nghiệm tìm hiểu cuộc đời, thân thế, sự nghiệp của Chủ tịch Hồ Chí Minh & thực hành 5 chuẩn mực đạo đức cách mạng theo Quy định 144-QĐ/TW.
            </p>
          </div>

          {/* Huy hiệu thành tích & Thống kê nhanh */}
          <div className="flex items-center gap-4 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-amber-400/40 shadow-2xl shrink-0">
            <div className="text-center px-3 border-r border-white/20">
              <div className="text-2xl sm:text-3xl font-black text-amber-300 font-serif">{questions.length}</div>
              <div className="text-[11px] text-slate-300 font-semibold uppercase tracking-wider">Câu hỏi</div>
            </div>
            <div className="text-center px-3 border-r border-white/20">
              <div className="text-2xl sm:text-3xl font-black text-amber-300 font-serif">{submissions.length}</div>
              <div className="text-[11px] text-slate-300 font-semibold uppercase tracking-wider">Lượt thi</div>
            </div>
            <div className="text-center px-3">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-serif">
                {submissions.length > 0
                  ? `${Math.round((submissions.filter((s) => s.passed).length / submissions.length) * 100)}%`
                  : '100%'}
              </div>
              <div className="text-[11px] text-slate-300 font-semibold uppercase tracking-wider">Tỷ lệ đạt</div>
            </div>
          </div>
        </div>

        {/* Thanh chuyển đổi phân hệ chính */}
        <div className="max-w-6xl mx-auto mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-2 border-t border-white/20 pt-4">
          <button
            onClick={() => {
              hcmSfx.playClick(650);
              setActiveTab('EXAM');
            }}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'EXAM'
                ? 'bg-amber-400 text-slate-950 shadow-lg font-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Play className="w-4 h-4" />
            <span>Phòng Thi Trực Tuyến</span>
          </button>

          <button
            onClick={() => {
              hcmSfx.playClick(650);
              setActiveTab('LEADERBOARD');
            }}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'LEADERBOARD'
                ? 'bg-amber-400 text-slate-950 shadow-lg font-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Bảng Xếp Hạng &amp; Thống Kê Chi Bộ</span>
          </button>

          <button
            onClick={() => {
              hcmSfx.playClick(650);
              setActiveTab('STUDY_GUIDE');
            }}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'STUDY_GUIDE'
                ? 'bg-amber-400 text-slate-950 shadow-lg font-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Đề Cương Ôn Tập Lịch Sử</span>
          </button>

          <button
            onClick={() => {
              hcmSfx.playClick(650);
              setActiveTab('ADMIN');
            }}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'ADMIN'
                ? 'bg-amber-400 text-slate-950 shadow-lg font-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Cài Đặt Cuộc Thi &amp; Quản Lý Đề</span>
          </button>
        </div>
      </section>

      {/* =========================================================================
          NỘI DUNG CHÍNH THEO TAB ĐANG CHỌN
          ========================================================================= */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* =====================================================================
            TAB 1: PHÒNG THI TRỰC TUYẾN (EXAM)
            ===================================================================== */}
        {activeTab === 'EXAM' && (
          <div className="space-y-6">
            {/* 1.1 BƯỚC ĐĂNG KÝ VÀO THI */}
            {examStep === 'REGISTER' && (
              <div className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-amber-300 shadow-xl p-6 sm:p-10 space-y-6">
                <div className="text-center space-y-2 border-b border-slate-200 pb-5">
                  <span className="inline-block px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-black tracking-wider uppercase">
                    ĐĂNG KÝ THÔNG TIN DỰ THI
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-black text-rose-950">
                    Chào Mừng Đồng Chí Tham Gia Hội Thi
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Mỗi lượt thi gồm <strong>{config.totalQuestionsPerAttempt} câu hỏi trắc nghiệm</strong> trong thời gian <strong>{config.durationMinutes} phút</strong>. Đạt từ <strong>{config.passingScorePercent}%</strong> trở lên sẽ được cấp Giấy chứng nhận điện tử.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Chọn 1 trong 3 Bảng thi theo nhóm đối tượng */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Chọn Bảng thi theo đối tượng <span className="text-rose-600">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {CONTEST_BRACKETS.map((b) => {
                        const active = candidateBracket === b.id;
                        return (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                              setCandidateBracket(b.id);
                              setCandidateRole(b.defaultRole);
                            }}
                            className={`text-left p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                              active
                                ? 'bg-rose-50 border-rose-600 shadow-sm ring-2 ring-rose-200'
                                : 'bg-white border-slate-200 hover:border-amber-400'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <span className={`text-[11px] font-black uppercase px-2 py-0.5 rounded-full ${active ? 'bg-rose-700 text-white' : 'bg-slate-100 text-slate-700'}`}>
                                {b.code}
                              </span>
                              {active && <CheckCircle2 className="w-4 h-4 text-rose-700" />}
                            </div>
                            <div className="text-sm font-extrabold text-slate-900">{b.label}</div>
                            <p className="text-[11px] text-slate-600 leading-snug mt-0.5">{b.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Họ và tên thí sinh <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                      placeholder="Ví dụ: Nguyễn Văn An"
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none text-slate-900 font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Chi bộ / Đảng bộ trực thuộc <span className="text-rose-600">*</span>
                      </label>
                      <select
                        value={candidateUnitId}
                        onChange={(e) => setCandidateUnitId(e.target.value)}
                        className="w-full px-3 py-3 rounded-xl border-2 border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none text-slate-900 font-semibold bg-white"
                      >
                        {units.map((u) => (
                          <option key={u.id} value={u.id}>
                            {u.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Đối tượng / Chức vụ
                      </label>
                      <select
                        value={candidateRole}
                        onChange={(e) => setCandidateRole(e.target.value)}
                        className="w-full px-3 py-3 rounded-xl border-2 border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none text-slate-900 font-semibold bg-white"
                      >
                        <option value="Đảng viên">Đảng viên</option>
                        <option value="Bí thư / Chi ủy viên">Bí thư / Chi ủy viên</option>
                        <option value="Cán bộ công chức">Cán bộ công chức</option>
                        <option value="Đoàn viên thanh niên">Đoàn viên thanh niên</option>
                        <option value="Hội viên Cựu chiến binh">Hội viên Cựu chiến binh</option>
                        <option value="Hội viên Phụ nữ">Hội viên Phụ nữ</option>
                        <option value="Giáo viên / Học sinh">Giáo viên / Học sinh</option>
                        <option value="Quần chúng nhân dân">Quần chúng nhân dân</option>
                      </select>
                    </div>
                  </div>

                  {candidateUnitId === 'unit_khac' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Nhập tên Chi bộ / Cơ quan của đồng chí
                      </label>
                      <input
                        type="text"
                        value={candidateCustomUnit}
                        onChange={(e) => setCandidateCustomUnit(e.target.value)}
                        placeholder="Nhập tên đơn vị..."
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:border-amber-500 outline-none font-medium"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Số điện thoại liên hệ (tùy chọn)
                    </label>
                    <input
                      type="tel"
                      value={candidatePhone}
                      onChange={(e) => setCandidatePhone(e.target.value)}
                      placeholder="09xx xxx xxx (phục vụ trao giải và chứng nhận)"
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:border-amber-500 outline-none font-medium"
                    />
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 space-y-1.5">
                    <div className="font-bold flex items-center gap-1.5 text-amber-900">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Thể lệ &amp; Thang điểm thi đua:</span>
                    </div>
                    <p>• Trả lời đúng từ 16/20 câu (≥ 80%): Đạt danh hiệu Giỏi / Xuất sắc, nhận Giấy chứng nhận điện tử của Đảng bộ Phường.</p>
                    <p>• Điểm số và tỷ lệ tham gia sẽ được cộng vào điểm đánh giá phong trào thi đua của Chi bộ cuối năm.</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleStartExam}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-700 via-rose-800 to-amber-600 hover:from-rose-800 hover:to-amber-700 text-white font-black text-base uppercase tracking-wider shadow-xl hover:shadow-2xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    <span>Bắt Đầu Làm Bài Thi Ngay</span>
                  </button>
                </div>
              </div>
            )}

            {/* 1.2 BƯỚC LÀM BÀI TRỰC TIẾP (TESTING) */}
            {examStep === 'TESTING' && activeQuestions.length > 0 && (
              <div className="space-y-6">
                {/* Thanh điều khiển phòng thi trên đỉnh */}
                <div className="sticky top-2 z-30 bg-slate-900 text-white p-3 sm:p-4 rounded-2xl border-2 border-amber-400 shadow-2xl flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center font-bold text-sm">
                      {currentIndex + 1}
                    </div>
                    <div>
                      <div className="text-[10px] text-amber-300 font-mono uppercase tracking-wider">
                        TIẾN ĐỘ LÀM BÀI
                      </div>
                      <div className="text-xs sm:text-sm font-bold">
                        Đã làm: {Object.keys(selectedAnswers).length} / {activeQuestions.length} câu
                      </div>
                    </div>
                  </div>

                  {/* Đồng hồ đếm ngược sinh động */}
                  <div
                    className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-xl border font-mono font-black text-sm sm:text-base shadow-inner ${
                      timeLeftSeconds <= 180
                        ? 'bg-red-600 text-white border-red-300 animate-pulse'
                        : 'bg-black/60 text-amber-300 border-amber-400/50'
                    }`}
                  >
                    <Clock className="w-4 h-4 text-amber-300 animate-spin-slow" />
                    <span>{formatTime(timeLeftSeconds)}</span>
                  </div>

                  {/* Nút nộp bài */}
                  <button
                    type="button"
                    onClick={() => setShowSubmitConfirm(true)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <FileCheck className="w-4 h-4" />
                    <span>Nộp Bài Thi</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Cột chính: Nội dung câu hỏi và 4 đáp án */}
                  <div className="lg:col-span-8 bg-white rounded-3xl border-2 border-amber-300 shadow-xl p-5 sm:p-8 space-y-6">
                    {/* Header câu hỏi */}
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3 gap-3">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-900 font-bold text-xs">
                          Câu {currentIndex + 1} / {activeQuestions.length}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${
                            CATEGORY_LABELS[activeQuestions[currentIndex].category].color
                          }`}
                        >
                          {CATEGORY_LABELS[activeQuestions[currentIndex].category].label}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleFlag(currentIndex)}
                        className={`px-2.5 py-1 rounded-xl border text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                          flaggedQuestions[currentIndex]
                            ? 'bg-amber-100 text-amber-900 border-amber-400'
                            : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200'
                        }`}
                        title="Đánh dấu để xem lại câu này trước khi nộp"
                      >
                        <Flag className={`w-3.5 h-3.5 ${flaggedQuestions[currentIndex] ? 'fill-amber-500 text-amber-600' : ''}`} />
                        <span className="hidden sm:inline">
                          {flaggedQuestions[currentIndex] ? 'Đã gắn cờ' : 'Gắn cờ'}
                        </span>
                      </button>
                    </div>

                    {/* Tiêu đề câu hỏi */}
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                      {activeQuestions[currentIndex].question}
                    </h3>

                    {/* 4 Lựa chọn đáp án */}
                    <div className="space-y-3 pt-2">
                      {activeQuestions[currentIndex].options.map((opt, optIdx) => {
                        const isSelected = selectedAnswers[currentIndex] === optIdx;
                        const optionLabels = ['A', 'B', 'C', 'D'];

                        return (
                          <div
                            key={optIdx}
                            onClick={() => handleSelectOption(currentIndex, optIdx)}
                            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-3.5 ${
                              isSelected
                                ? 'bg-amber-50 border-amber-500 shadow-md ring-2 ring-amber-200 text-slate-950 font-bold'
                                : 'bg-white border-slate-200 hover:border-slate-400 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span
                              className={`w-8 h-8 rounded-xl font-bold flex items-center justify-center shrink-0 text-sm transition-colors ${
                                isSelected
                                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {optionLabels[optIdx]}
                            </span>
                            <span className="text-sm sm:text-base leading-relaxed">{opt}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Nút chuyển câu trước / sau */}
                    <div className="flex items-center justify-between border-t border-slate-200 pt-5">
                      <button
                        type="button"
                        disabled={currentIndex === 0}
                        onClick={() => {
                          hcmSfx.playClick(600);
                          setCurrentIndex((prev) => Math.max(0, prev - 1));
                        }}
                        className="px-4 py-2.5 rounded-xl border border-slate-300 font-bold text-xs sm:text-sm text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Câu trước</span>
                      </button>

                      <div className="text-xs text-slate-500 font-semibold">
                        {selectedAnswers[currentIndex] !== undefined ? 'Đã chọn đáp án' : 'Chưa chọn'}
                      </div>

                      <button
                        type="button"
                        disabled={currentIndex === activeQuestions.length - 1}
                        onClick={() => {
                          hcmSfx.playClick(600);
                          setCurrentIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1));
                        }}
                        className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <span>Câu sau</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Cột phụ: Bàn cờ câu hỏi (Question Grid Palette) */}
                  <div className="lg:col-span-4 bg-white rounded-3xl border-2 border-slate-200 shadow-xl p-5 space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <h4 className="font-serif font-bold text-slate-900 text-sm">
                        Bàn cờ câu hỏi (1 — {activeQuestions.length})
                      </h4>
                      <span className="text-xs text-slate-500 font-mono">
                        {Object.keys(selectedAnswers).length}/{activeQuestions.length}
                      </span>
                    </div>

                    {/* Lưới nút các câu hỏi */}
                    <div className="grid grid-cols-5 gap-2">
                      {activeQuestions.map((_, qIdx) => {
                        const isDone = selectedAnswers[qIdx] !== undefined;
                        const isCurrent = currentIndex === qIdx;
                        const isFlagged = flaggedQuestions[qIdx];

                        return (
                          <button
                            key={qIdx}
                            type="button"
                            onClick={() => {
                              hcmSfx.playClick(600);
                              setCurrentIndex(qIdx);
                            }}
                            className={`h-11 rounded-xl text-xs font-black relative transition-all cursor-pointer flex items-center justify-center ${
                              isCurrent
                                ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-300 shadow-lg scale-105'
                                : isDone
                                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                            }`}
                          >
                            <span>{qIdx + 1}</span>
                            {isFlagged && (
                              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-white" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Chú thích màu sắc */}
                    <div className="text-[11px] text-slate-600 space-y-1.5 pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded bg-emerald-600 shrink-0" />
                        <span>Đã trả lời</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded bg-slate-200 border border-slate-300 shrink-0" />
                        <span>Chưa trả lời</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded bg-amber-500 ring-2 ring-amber-300 shrink-0" />
                        <span>Đang xem</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400 ring-1 ring-slate-400 shrink-0" />
                        <span>Đã gắn cờ xem lại</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setShowSubmitConfirm(true)}
                        className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <FileCheck className="w-4 h-4" />
                        <span>Nộp bài &amp; Kết thúc</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 1.3 BƯỚC XEM KẾT QUẢ & VINH DANH (RESULT) */}
            {examStep === 'RESULT' && latestSubmission && (
              <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
                {/* Thẻ tổng kết điểm số */}
                <div className="bg-white rounded-3xl border-2 border-amber-400 shadow-2xl p-6 sm:p-10 text-center space-y-6 max-w-3xl mx-auto">
                  <div className="space-y-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-black uppercase tracking-wider">
                      KẾT QUẢ BÀI THI CHÍNH THỨC
                    </span>
                    <h2 className="font-serif text-2xl sm:text-4xl font-black text-rose-950">
                      Chúc Mừng Đồng Chí {latestSubmission.fullName}!
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Đơn vị: <strong>{latestSubmission.unitName}</strong> · Chức vụ: {latestSubmission.roleTitle}
                    </p>
                  </div>

                  {/* Vòng tròn điểm số sinh động */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-4">
                    <div className="relative w-36 h-36 rounded-full bg-gradient-to-tr from-rose-700 to-amber-500 p-1.5 shadow-2xl flex items-center justify-center text-white">
                      <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center">
                        <span className="font-serif text-3xl sm:text-4xl font-black text-amber-300">
                          {latestSubmission.score}/{latestSubmission.totalQuestions}
                        </span>
                        <span className="text-[10px] text-slate-300 font-mono font-bold uppercase">
                          Câu đúng
                        </span>
                      </div>
                    </div>

                    <div className="text-left space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-bold uppercase">Điểm quy đổi:</span>
                        <span className="text-xl font-black text-rose-900 font-serif">
                          {latestSubmission.scorePercent} / 100 điểm
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-bold uppercase">Thời gian làm bài:</span>
                        <span className="text-sm font-bold text-slate-800">
                          {Math.floor(latestSubmission.timeSpentSeconds / 60)} phút {latestSubmission.timeSpentSeconds % 60} giây
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-bold uppercase">Đánh giá xếp loại:</span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-black uppercase shadow-xs ${
                            latestSubmission.scorePercent >= 90
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-400'
                              : latestSubmission.scorePercent >= 80
                              ? 'bg-blue-100 text-blue-900 border border-blue-400'
                              : latestSubmission.scorePercent >= 65
                              ? 'bg-amber-100 text-amber-900 border border-amber-400'
                              : 'bg-rose-100 text-rose-900 border border-rose-400'
                          }`}
                        >
                          {latestSubmission.scorePercent >= 90
                            ? 'XUẤT SẮC ★★★'
                            : latestSubmission.scorePercent >= 80
                            ? 'GIỎI ★★'
                            : latestSubmission.scorePercent >= 65
                            ? 'KHÁ ★'
                            : 'ĐẠT YÊU CẦU'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Nút hành động */}
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-3 border-t border-slate-200">
                    {latestSubmission.passed && (
                      <button
                        type="button"
                        onClick={() => {
                          hcmSfx.playTrophy();
                          setShowCertificateModal(true);
                        }}
                        className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 text-slate-950 font-black text-sm shadow-xl transition-all cursor-pointer flex items-center gap-2 ring-2 ring-amber-300"
                      >
                        <Award className="w-5 h-5 text-rose-900" />
                        <span>Xem &amp; Tải Giấy Chứng Nhận Điện Tử</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        hcmSfx.playClick(650);
                        setExamStep('REGISTER');
                      }}
                      className="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-all cursor-pointer flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Thi Lại Lượt Mới</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        hcmSfx.playClick(650);
                        setActiveTab('LEADERBOARD');
                      }}
                      className="px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Trophy className="w-4 h-4 text-amber-300" />
                      <span>Xem Bảng Xếp Hạng</span>
                    </button>
                  </div>
                </div>

                {/* Bảng rà soát chi tiết từng câu hỏi & lời giải lịch sử */}
                <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-rose-700" />
                      <span>Đối Chiếu Đáp Án &amp; Nguồn Tư Liệu Lịch Sử</span>
                    </h3>
                    <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                      Học tập từ các câu hỏi để ghi nhớ sâu sắc
                    </span>
                  </div>

                  <div className="space-y-4">
                    {activeQuestions.map((q, idx) => {
                      const userAns = latestSubmission.answers[idx];
                      const isCorrect = userAns === q.correctIndex;

                      return (
                        <div
                          key={q.id}
                          className={`p-4 sm:p-5 rounded-2xl border-2 transition-all ${
                            isCorrect ? 'bg-emerald-50/60 border-emerald-300' : 'bg-rose-50/60 border-rose-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <span className="font-serif font-black text-sm text-slate-900">
                              Câu {idx + 1}: {q.question}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 flex items-center gap-1 ${
                                isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle className="w-3.5 h-3.5" />
                                  <span>Đúng</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>Sai</span>
                                </>
                              )}
                            </span>
                          </div>

                          <div className="text-xs space-y-1 text-slate-700 mt-2">
                            <p>
                              • Đáp án đồng chí chọn:{' '}
                              <strong>
                                {userAns !== undefined
                                  ? `${['A', 'B', 'C', 'D'][userAns]}. ${q.options[userAns]}`
                                  : 'Chưa chọn'}
                              </strong>
                            </p>
                            {!isCorrect && (
                              <p className="text-emerald-800 font-bold">
                                • Đáp án đúng chuẩn xác: {['A', 'B', 'C', 'D'][q.correctIndex]}. {q.options[q.correctIndex]}
                              </p>
                            )}
                            <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200 mt-2 text-slate-600 italic">
                              <strong>Lý giải lịch sử:</strong> {q.explanation}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =====================================================================
            TAB 2: BẢNG XẾP HẠNG & THỐNG KÊ CHI BỘ / ĐẢNG BỘ
            ===================================================================== */}
        {activeTab === 'LEADERBOARD' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Header thống kê & xuất dữ liệu */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-md">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-black text-rose-950">
                  Bảng Xếp Hạng Thi Đua Các Chi, Đảng Bộ
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Theo dõi số lượng đảng viên tham gia, tỷ lệ hoàn thành và điểm số trung bình của từng đơn vị.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => void syncLeaderboardFromServer()}
                  disabled={syncingLeaderboard}
                  className="px-3 py-2 rounded-xl border border-blue-200 bg-[#EFF6FF] hover:bg-blue-100 text-blue-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                  title="Đồng bộ bài thi toàn Phường từ máy chủ"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncingLeaderboard ? 'animate-spin' : ''}`} />
                  <span>{syncingLeaderboard ? 'Đang đồng bộ...' : `Đồng bộ toàn Phường (${cloudSyncedCount})`}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                  title="In bảng xếp hạng thi đua A4 báo cáo Đảng ủy Phường"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>In Báo cáo Thi đua A4</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportCSV}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer transition-all"
                  title="Xuất bảng số liệu phục vụ báo cáo Đảng bộ phường"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Xuất Báo Cáo Excel / CSV</span>
                </button>
              </div>
            </div>

            {/* THỐNG KÊ THEO 3 BẢNG THI */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              {([
                { id: 'ALL' as const, code: 'Tổng hợp', label: 'Tất cả bảng thi' },
                ...CONTEST_BRACKETS.map((b) => ({ id: b.id, code: b.code, label: b.label })),
              ]).map((item) => {
                const count =
                  item.id === 'ALL'
                    ? submissions.length
                    : submissions.filter((s) => {
                        if (s.bracket) return s.bracket === item.id;
                        const role = (s.roleTitle || '').toLowerCase();
                        if (item.id === 'DOAN_VIEN') return role.includes('đoàn viên') || role.includes('thanh niên');
                        if (item.id === 'HOC_SINH') return role.includes('học sinh') || role.includes('thiếu nhi') || role.includes('giáo viên');
                        return !role.includes('đoàn viên') && !role.includes('học sinh');
                      }).length;
                const active = leaderboardBracketFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLeaderboardBracketFilter(item.id)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-rose-50 border-rose-600 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-amber-300'
                    }`}
                  >
                    <div className="text-[11px] font-bold uppercase text-rose-700">{item.code}</div>
                    <div className="text-sm font-extrabold text-slate-900">{item.label}</div>
                    <div className="text-xs font-semibold text-slate-600 mt-1">{count} lượt dự thi</div>
                  </button>
                );
              })}
            </div>

            {/* BẢNG XẾP HẠNG TẬP THỂ (CHI BỘ DẪN ĐẦU) */}
            <div className="bg-white rounded-3xl border-2 border-amber-300 shadow-xl overflow-hidden">
              <div className="p-5 bg-gradient-to-r from-amber-50 to-rose-50 border-b border-amber-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-600" />
                  <h3 className="font-serif font-black text-base text-rose-950">
                    BẢNG XẾP HẠNG THI ĐUA TẬP THỂ ({unitStats.length} ĐƠN VỊ)
                  </h3>
                </div>
                <span className="text-xs text-rose-900 font-bold bg-white px-2.5 py-1 rounded-full border border-rose-200 shadow-xs">
                  Cập nhật thời gian thực
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[11px] border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4 text-center w-14">Hạng</th>
                      <th className="py-3 px-4">Tên Chi bộ / Đơn vị</th>
                      <th className="py-3 px-4 text-center">Số lượt thi</th>
                      <th className="py-3 px-4 text-center">Tiến độ tham gia</th>
                      <th className="py-3 px-4 text-center">Điểm TB</th>
                      <th className="py-3 px-4 text-center">Xếp loại phong trào</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {unitStats.map((u, idx) => {
                      const isTop1 = idx === 0;
                      const isTop2 = idx === 1;
                      const isTop3 = idx === 2;

                      return (
                        <tr
                          key={u.id}
                          className={`hover:bg-amber-50/50 transition-colors ${
                            isTop1 ? 'bg-amber-50/70 font-semibold' : ''
                          }`}
                        >
                          <td className="py-3.5 px-4 text-center">
                            {isTop1 ? (
                              <span className="w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center mx-auto shadow-sm">
                                1
                              </span>
                            ) : isTop2 ? (
                              <span className="w-7 h-7 rounded-full bg-slate-300 text-slate-900 font-black flex items-center justify-center mx-auto shadow-sm">
                                2
                              </span>
                            ) : isTop3 ? (
                              <span className="w-7 h-7 rounded-full bg-amber-700 text-white font-black flex items-center justify-center mx-auto shadow-sm">
                                3
                              </span>
                            ) : (
                              <span className="text-slate-500 font-bold">{idx + 1}</span>
                            )}
                          </td>

                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            <div className="flex items-center gap-2">
                              <span>{u.name}</span>
                              {isTop1 && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase">
                                  Dẫn đầu
                                </span>
                              )}
                            </div>
                          </td>

                          <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-800">
                            {u.participantCount} lượt
                          </td>

                          <td className="py-3.5 px-4 text-center">
                            <div className="inline-flex items-center gap-2 w-32">
                              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-amber-500 to-rose-600 rounded-full"
                                  style={{ width: `${u.participationRate}%` }}
                                />
                              </div>
                              <span className="text-[11px] font-mono font-bold text-slate-700">
                                {u.participationRate}%
                              </span>
                            </div>
                          </td>

                          <td className="py-3.5 px-4 text-center font-mono font-black text-rose-800 text-base">
                            {u.avgScore}đ
                          </td>

                          <td className="py-3.5 px-4 text-center">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                u.avgScore >= 85
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : u.avgScore >= 70
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {u.avgScore >= 85
                                ? 'Tiêu biểu'
                                : u.avgScore >= 70
                                ? 'Khá tốt'
                                : 'Đang hoàn thành'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* BẢNG KẾT QUẢ CÁ NHÂN & TÌM KIẾM */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <h3 className="font-serif font-black text-base sm:text-lg text-slate-900 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-rose-700" />
                  <span>Danh Sách Thí Sinh Dự Thi ({filteredSubmissions.length})</span>
                </h3>

                {/* Bộ lọc theo Chi bộ & Tìm kiếm */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchCandidate}
                      onChange={(e) => setSearchCandidate(e.target.value)}
                      placeholder="Tìm tên thí sinh..."
                      className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-amber-500 w-40 sm:w-48"
                    />
                  </div>

                  <select
                    value={filterUnitId}
                    onChange={(e) => setFilterUnitId(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs outline-none bg-white font-medium"
                  >
                    <option value="ALL">Tất cả chi bộ</option>
                    {units.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[11px] border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3">Họ và tên</th>
                      <th className="py-2.5 px-3">Chi bộ / Đơn vị</th>
                      <th className="py-2.5 px-3">Chức vụ</th>
                      <th className="py-2.5 px-3 text-center">Điểm số</th>
                      <th className="py-2.5 px-3 text-center">Thời gian</th>
                      <th className="py-2.5 px-3 text-center">Mã chứng nhận</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSubmissions.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-bold text-slate-900">{s.fullName}</td>
                        <td className="py-2.5 px-3 text-slate-700">{s.unitName}</td>
                        <td className="py-2.5 px-3 text-slate-600">{s.roleTitle}</td>
                        <td className="py-2.5 px-3 text-center font-mono font-bold text-rose-800">
                          {s.score}/{s.totalQuestions} ({s.scorePercent}đ)
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono text-slate-500 text-xs">
                          {Math.floor(s.timeSpentSeconds / 60)}p{s.timeSpentSeconds % 60}s
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono text-xs text-amber-700 font-bold">
                          {s.certificateCode}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            TAB 3: ĐỀ CƯƠNG ÔN TẬP LỊCH SỬ (STUDY GUIDE)
            ===================================================================== */}
        {activeTab === 'STUDY_GUIDE' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-2">
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase">
                TÀI LIỆU HỌC TẬP CHÍNH THỨC
              </span>
              <h2 className="font-serif text-2xl font-black text-rose-950">
                Đề Cương Ôn Tập Hội Thi Trực Tuyến Lời Bác
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Hệ thống kiến thức cốt lõi được Ban Tuyên giáo và Đảng bộ phường Thủ Dầu Một biên soạn chuẩn xác theo Hồ Chí Minh Toàn tập và Quy định 144-QĐ/TW.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Chuyên đề 1: Thân thế & Quê hương */}
              <div className="bg-white p-5 rounded-3xl border-2 border-amber-200 shadow-md space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-bold flex items-center justify-center">
                    01
                  </span>
                  <h3 className="font-serif font-black text-rose-900 text-base">
                    Thân thế, Quê hương &amp; Tuổi trẻ (1890 - 1911)
                  </h3>
                </div>
                <ul className="text-xs sm:text-sm text-slate-700 space-y-2 list-disc list-inside leading-relaxed">
                  <li>Sinh ngày <strong>19/5/1890</strong> tại quê ngoại làng Hoàng Trù, lớn lên ở quê nội làng Kim Liên (Nam Đàn, Nghệ An).</li>
                  <li>Thân phụ: Cụ Phó bảng <strong>Nguyễn Sinh Sắc</strong>; Thân mẫu: Bà <strong>Hoàng Thị Loan</strong>.</li>
                  <li>Dạy học tại trường <strong>Dục Thanh (Phan Thiết)</strong> trước khi sang Pháp.</li>
                  <li>Cụ Phó bảng Nguyễn Sinh Sắc từng gắn bó với vùng đất Thủ Dầu Một tại Chùa Hội Khánh.</li>
                </ul>
              </div>

              {/* Chuyên đề 2: Hành trình cứu nước */}
              <div className="bg-white p-5 rounded-3xl border-2 border-sky-200 shadow-md space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-sky-100 text-sky-800 font-bold flex items-center justify-center">
                    02
                  </span>
                  <h3 className="font-serif font-black text-rose-900 text-base">
                    Hành trình 30 năm bôn ba cứu nước (1911 - 1941)
                  </h3>
                </div>
                <ul className="text-xs sm:text-sm text-slate-700 space-y-2 list-disc list-inside leading-relaxed">
                  <li>Ngày <strong>05/6/1911</strong>: Rời Bến cảng Nhà Rồng trên tàu Latouche-Tréville lấy tên Văn Ba.</li>
                  <li>Năm <strong>1919</strong>: Gửi bản "Yêu sách của nhân dân An Nam" ký tên Nguyễn Ái Quốc.</li>
                  <li>Tháng 7/1920: Đọc Luận cương Lênin; Tháng 12/1920: Bỏ phiếu gia nhập Quốc tế III.</li>
                  <li>Ngày <strong>03/02/1930</strong>: Chủ trì Hội nghị thành lập Đảng Cộng sản Việt Nam tại Hương Cảng.</li>
                  <li>Ngày <strong>28/01/1941</strong>: Trở về Tổ quốc tại cột mốc 108 Pác Bó (Cao Bằng).</li>
                </ul>
              </div>

              {/* Chuyên đề 3: Lãnh đạo Kháng chiến */}
              <div className="bg-white p-5 rounded-3xl border-2 border-rose-200 shadow-md space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-rose-100 text-rose-800 font-bold flex items-center justify-center">
                    03
                  </span>
                  <h3 className="font-serif font-black text-rose-900 text-base">
                    Lãnh đạo Cách mạng Tháng Tám &amp; Kháng chiến
                  </h3>
                </div>
                <ul className="text-xs sm:text-sm text-slate-700 space-y-2 list-disc list-inside leading-relaxed">
                  <li>Ngày <strong>02/9/1945</strong>: Đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.</li>
                  <li>Đêm <strong>19/12/1946</strong>: Ra Lời kêu gọi toàn quốc kháng chiến.</li>
                  <li>Năm <strong>1950</strong>: Trực tiếp ra mặt trận Chiến dịch Biên giới Thu - Đông.</li>
                  <li>Khẳng định chân lý: <em>"Không có gì quý hơn độc lập, tự do!"</em> và <em>"Miền Nam luôn ở trong trái tim tôi"</em>.</li>
                </ul>
              </div>

              {/* Chuyên đề 4: Tác phẩm & Di chúc & QĐ 144 */}
              <div className="bg-white p-5 rounded-3xl border-2 border-purple-200 shadow-md space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-purple-100 text-purple-800 font-bold flex items-center justify-center">
                    04
                  </span>
                  <h3 className="font-serif font-black text-rose-900 text-base">
                    Di chúc lịch sử &amp; 5 Chuẩn mực Quy định 144-QĐ/TW
                  </h3>
                </div>
                <ul className="text-xs sm:text-sm text-slate-700 space-y-2 list-disc list-inside leading-relaxed">
                  <li>Viết Di chúc từ <strong>10/5/1965</strong> đến tháng 5/1969. Dặn dò trước hết về đoàn kết trong Đảng.</li>
                  <li>Quy định <strong>144-QĐ/TW (09/5/2024)</strong> gồm 5 chuẩn mực đạo đức cách mạng:</li>
                  <li>1. Yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành.</li>
                  <li>2. Bản lĩnh, đổi mới, sáng tạo, dám nghĩ dám làm vì lợi ích chung.</li>
                  <li>3. Cần, kiệm, liêm, chính, chí công vô tư.</li>
                  <li>4. Đoàn kết, kỷ cương, tình thương, trách nhiệm.</li>
                  <li>5. Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            TAB 4: CÀI ĐẶT CUỘC THI & QUẢN TRỊ ĐỀ THI (ADMIN)
            ===================================================================== */}
        {activeTab === 'ADMIN' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Header Admin */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-md flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-black uppercase">
                  BAN TỔ CHỨC HỘI THI
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-black text-rose-950 mt-1">
                  Cài Đặt &amp; Quản Lý Ngân Hàng Đề Thi
                </h2>
              </div>

              {/* Sub-tabs Admin */}
              <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setAdminTab('QUESTIONS')}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    adminTab === 'QUESTIONS'
                      ? 'bg-rose-800 text-white shadow-sm'
                      : 'text-slate-700 hover:text-black'
                  }`}
                >
                  Ngân hàng câu hỏi ({questions.length})
                </button>

                <button
                  type="button"
                  onClick={() => setAdminTab('UPLOAD')}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    adminTab === 'UPLOAD'
                      ? 'bg-rose-800 text-white shadow-sm'
                      : 'text-slate-700 hover:text-black'
                  }`}
                >
                  Upload câu hỏi
                </button>

                <button
                  type="button"
                  onClick={() => setAdminTab('CONFIG')}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    adminTab === 'CONFIG'
                      ? 'bg-rose-800 text-white shadow-sm'
                      : 'text-slate-700 hover:text-black'
                  }`}
                >
                  Thông số hội thi
                </button>
              </div>
            </div>

            {/* 4.1 QUẢN LÝ NGÂN HÀNG CÂU HỎI */}
            {adminTab === 'QUESTIONS' && (
              <div className="space-y-6">
                {/* Thanh công cụ thêm mới & lọc */}
                <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingQuestion(null);
                        setFormQuestion({
                          id: '',
                          question: '',
                          options: ['', '', '', ''],
                          correctIndex: 0,
                          explanation: '',
                          category: 'ORIGIN',
                          difficulty: 'EASY',
                        });
                        setIsAddingNew(true);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-700 to-amber-600 hover:from-rose-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Thêm Câu Hỏi Mới</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetQuestions}
                      className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer border border-slate-300"
                      title="Khôi phục ngân hàng câu hỏi gốc của Đảng bộ"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Khôi phục mặc định</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={questionSearch}
                        onChange={(e) => setQuestionSearch(e.target.value)}
                        placeholder="Tìm từ khóa câu hỏi..."
                        className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-amber-500 w-48"
                      />
                    </div>

                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs outline-none bg-white font-medium"
                    >
                      <option value="ALL">Tất cả chủ đề</option>
                      <option value="ORIGIN">Thân thế &amp; Quê hương</option>
                      <option value="JOURNEY">Hành trình cứu nước</option>
                      <option value="LEADERSHIP">Lãnh đạo Kháng chiến</option>
                      <option value="WORKS_LEGACY">Tác phẩm &amp; Di chúc</option>
                      <option value="IDEOLOGY_144">Tư tưởng &amp; QĐ 144</option>
                    </select>
                  </div>
                </div>

                {/* Form thêm mới / Chỉnh sửa modal */}
                {(isAddingNew || editingQuestion) && (
                  <form
                    onSubmit={handleSaveQuestion}
                    className="bg-amber-50/70 p-6 rounded-3xl border-2 border-amber-400 shadow-xl space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-amber-200 pb-3">
                      <h4 className="font-serif font-black text-rose-950 text-base">
                        {editingQuestion ? 'Chỉnh Sửa Câu Hỏi' : 'Thêm Câu Hỏi Mới Vào Ngân Hàng Đề'}
                      </h4>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingNew(false);
                          setEditingQuestion(null);
                        }}
                        className="text-slate-500 hover:text-black"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Nội dung câu hỏi:
                      </label>
                      <textarea
                        rows={3}
                        value={formQuestion.question}
                        onChange={(e) => setFormQuestion({ ...formQuestion, question: e.target.value })}
                        placeholder="Nhập nội dung câu hỏi..."
                        className="w-full p-3 rounded-xl border border-slate-300 text-sm font-semibold outline-none focus:border-amber-500 bg-white"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {['A', 'B', 'C', 'D'].map((lbl, idx) => (
                        <div key={idx} className="space-y-1">
                          <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                            <span>Đáp án {lbl}:</span>
                            <span className="text-[11px] font-normal text-slate-500">
                              <input
                                type="radio"
                                name="correctOption"
                                checked={formQuestion.correctIndex === idx}
                                onChange={() => setFormQuestion({ ...formQuestion, correctIndex: idx })}
                                className="mr-1"
                              />
                              Đáp án đúng
                            </span>
                          </label>
                          <input
                            type="text"
                            value={formQuestion.options[idx]}
                            onChange={(e) => {
                              const newOpts = [...formQuestion.options] as [string, string, string, string];
                              newOpts[idx] = e.target.value;
                              setFormQuestion({ ...formQuestion, options: newOpts });
                            }}
                            placeholder={`Nội dung đáp án ${lbl}...`}
                            className={`w-full p-2.5 rounded-xl border text-xs font-medium outline-none bg-white ${
                              formQuestion.correctIndex === idx
                                ? 'border-emerald-500 ring-2 ring-emerald-200 font-bold'
                                : 'border-slate-300'
                            }`}
                            required
                          />
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Chủ đề:</label>
                        <select
                          value={formQuestion.category}
                          onChange={(e) =>
                            setFormQuestion({
                              ...formQuestion,
                              category: e.target.value as ContestQuestion['category'],
                            })
                          }
                          className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium bg-white outline-none"
                        >
                          <option value="ORIGIN">Thân thế &amp; Quê hương</option>
                          <option value="JOURNEY">Hành trình cứu nước</option>
                          <option value="LEADERSHIP">Lãnh đạo Kháng chiến</option>
                          <option value="WORKS_LEGACY">Tác phẩm &amp; Di chúc</option>
                          <option value="IDEOLOGY_144">Tư tưởng &amp; QĐ 144</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Mức độ khó:</label>
                        <select
                          value={formQuestion.difficulty}
                          onChange={(e) =>
                            setFormQuestion({
                              ...formQuestion,
                              difficulty: e.target.value as ContestQuestion['difficulty'],
                            })
                          }
                          className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium bg-white outline-none"
                        >
                          <option value="EASY">Dễ (Kiến thức phổ thông)</option>
                          <option value="MEDIUM">Trung bình</option>
                          <option value="HARD">Nâng cao (Nghiên cứu chuyên sâu)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Lý giải tư liệu lịch sử (Đối chiếu Hồ Chí Minh Toàn tập):
                      </label>
                      <input
                        type="text"
                        value={formQuestion.explanation}
                        onChange={(e) => setFormQuestion({ ...formQuestion, explanation: e.target.value })}
                        placeholder="Trích dẫn nguồn tư liệu chứng minh tính chính xác..."
                        className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none bg-white font-medium"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingNew(false);
                          setEditingQuestion(null);
                        }}
                        className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold shadow-md cursor-pointer"
                      >
                        Lưu Câu Hỏi
                      </button>
                    </div>
                  </form>
                )}

                {/* Danh sách câu hỏi */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-xl divide-y divide-slate-100 overflow-hidden">
                  {questions
                    .filter((q) => {
                      const matchCat = filterCategory === 'ALL' || q.category === filterCategory;
                      const matchSearch =
                        !questionSearch.trim() ||
                        q.question.toLowerCase().includes(questionSearch.toLowerCase());
                      return matchCat && matchSearch;
                    })
                    .map((q, idx) => (
                      <div key={q.id} className="p-4 sm:p-5 hover:bg-slate-50 transition-colors space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                                #{idx + 1}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${
                                  CATEGORY_LABELS[q.category].color
                                }`}
                              >
                                {CATEGORY_LABELS[q.category].label}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">
                                Độ khó: {q.difficulty}
                              </span>
                            </div>
                            <h5 className="font-bold text-sm text-slate-900 leading-snug">{q.question}</h5>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingQuestion(q);
                                setFormQuestion(q);
                                setIsAddingNew(false);
                              }}
                              className="p-1.5 rounded-lg text-slate-600 hover:text-amber-700 hover:bg-amber-50 cursor-pointer"
                              title="Chỉnh sửa câu hỏi"
                            >
                              <Edit className="w-4 h-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteQuestion(q.id)}
                              className="p-1.5 rounded-lg text-slate-600 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                              title="Xóa câu hỏi"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Đáp án tóm tắt */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600 pt-1">
                          {q.options.map((opt, oIdx) => (
                            <div
                              key={oIdx}
                              className={`truncate px-2 py-1 rounded ${
                                oIdx === q.correctIndex
                                  ? 'bg-emerald-50 text-emerald-900 font-bold border border-emerald-300'
                                  : ''
                              }`}
                            >
                              {['A', 'B', 'C', 'D'][oIdx]}. {opt}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* 4.2 UPLOAD CÂU HỎI HÀNG LOẠT */}
            {adminTab === 'UPLOAD' && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif font-black text-lg text-rose-950 flex items-center gap-2">
                    <Upload className="w-5 h-5 text-amber-600" />
                    <span>Upload &amp; Nhập Đề Thi Hàng Loạt</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Hỗ trợ dán danh sách câu hỏi dạng văn bản chuẩn hoặc định dạng JSON. Hệ thống sẽ tự động bóc tách và nạp vào ngân hàng câu hỏi.
                  </p>
                </div>

                {uploadFeedback && (
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{uploadFeedback}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    Dán văn bản câu hỏi tại đây:
                  </label>
                  <textarea
                    rows={8}
                    value={uploadText}
                    onChange={(e) => setUploadText(e.target.value)}
                    placeholder={`Ví dụ định dạng văn bản:
Câu 1: Bác Hồ sinh ngày tháng năm nào?
A. 19/5/1890
B. 19/5/1892
C. 03/2/1890
D. 02/9/1945

Hoặc định dạng JSON chuẩn:
[
  {
    "question": "Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập năm nào?",
    "options": ["1945", "1946", "1954", "1975"],
    "correctIndex": 0,
    "explanation": "Quảng trường Ba Đình ngày 02/9/1945"
  }
]`}
                    className="w-full p-4 rounded-2xl border-2 border-slate-300 focus:border-amber-500 font-mono text-xs outline-none bg-slate-50"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="text-xs text-slate-500 font-medium">
                    Ngân hàng câu hỏi hiện tại: <strong>{questions.length} câu</strong>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setUploadText('')}
                      className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      Xóa nội dung
                    </button>

                    <button
                      type="button"
                      onClick={handleProcessUploadText}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-700 to-amber-600 hover:from-rose-800 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Xác Nhận Nạp Câu Hỏi</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 4.3 THÔNG SỐ HỘI THI */}
            {adminTab === 'CONFIG' && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6 max-w-3xl">
                <h3 className="font-serif font-black text-lg text-rose-950 border-b border-slate-200 pb-3">
                  Cấu Hình Thông Số Hội Thi Trực Tuyến
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase mb-1">Tên hội thi:</label>
                    <input
                      type="text"
                      value={config.contestTitle}
                      onChange={(e) => setConfig({ ...config, contestTitle: e.target.value })}
                      className="w-full p-3 rounded-xl border border-slate-300 font-semibold outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase mb-1">Đơn vị tổ chức:</label>
                    <input
                      type="text"
                      value={config.organizer}
                      onChange={(e) => setConfig({ ...config, organizer: e.target.value })}
                      className="w-full p-3 rounded-xl border border-slate-300 font-semibold outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">
                        Thời gian thi (phút):
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={60}
                        value={config.durationMinutes}
                        onChange={(e) => setConfig({ ...config, durationMinutes: Number(e.target.value) })}
                        className="w-full p-3 rounded-xl border border-slate-300 font-bold outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">
                        Số câu mỗi đề thi:
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={50}
                        value={config.totalQuestionsPerAttempt}
                        onChange={(e) =>
                          setConfig({ ...config, totalQuestionsPerAttempt: Number(e.target.value) })
                        }
                        className="w-full p-3 rounded-xl border border-slate-300 font-bold outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-1">
                        Điểm đạt Giấy chứng nhận (%):
                      </label>
                      <input
                        type="number"
                        min={50}
                        max={100}
                        value={config.passingScorePercent}
                        onChange={(e) =>
                          setConfig({ ...config, passingScorePercent: Number(e.target.value) })
                        }
                        className="w-full p-3 rounded-xl border border-slate-300 font-bold outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        contestStorage.saveConfig(config);
                        hcmSfx.playSave();
                        alert('Đã lưu cấu hình thông số hội thi thành công!');
                      }}
                      className="px-6 py-3 rounded-xl bg-rose-800 hover:bg-rose-900 text-white font-bold text-xs uppercase shadow-md cursor-pointer"
                    >
                      Lưu Cấu Hình
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* =========================================================================
          MODAL XÁC NHẬN NỘP BÀI
          ========================================================================= */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl border-2 border-amber-400 p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <HelpCircle className="w-6 h-6" />
            </div>

            <h4 className="font-serif font-black text-xl text-slate-900">
              Xác Nhận Nộp Bài Thi?
            </h4>

            <p className="text-xs sm:text-sm text-slate-600">
              Đồng chí đã hoàn thành <strong>{Object.keys(selectedAnswers).length} / {activeQuestions.length}</strong> câu hỏi. Thời gian còn lại: <strong>{formatTime(timeLeftSeconds)}</strong>.
            </p>

            {Object.keys(selectedAnswers).length < activeQuestions.length && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-semibold">
                Lưu ý: Vẫn còn {activeQuestions.length - Object.keys(selectedAnswers).length} câu chưa chọn đáp án!
              </div>
            )}

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 font-bold text-xs text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Tiếp tục làm bài
              </button>
              <button
                type="button"
                onClick={handleSubmitExam}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md cursor-pointer"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL GIẤY CHỨNG NHẬN ĐIỆN TỬ (E-CERTIFICATE)
          ========================================================================= */}
      {showCertificateModal && latestSubmission && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto animate-in fade-in"
          onClick={() => setShowCertificateModal(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-amber-400 p-4 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header modal */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="font-serif font-bold text-rose-900 text-sm flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                <span>GIẤY CHỨNG NHẬN ĐIỆN TỬ CHÍNH THỨC</span>
              </span>
              <button
                type="button"
                onClick={() => setShowCertificateModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                title="Đóng cửa sổ (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* BẢN IN GIẤY CHỨNG NHẬN NGHỆ THUẬT */}
            <div
              id="certificate-print-area"
              className="relative p-6 sm:p-10 rounded-2xl bg-[#fffef7] border-4 border-double border-amber-600/80 shadow-inner text-center space-y-4 overflow-hidden"
            >
              {/* Quốc huy / Huy hiệu Bác */}
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-amber-900 uppercase tracking-widest">
                  ĐẢNG CỘNG SẢN VIỆT NAM QUANG VINH MUÔN NĂM
                </div>
                <div className="text-xs font-black text-rose-900 uppercase">
                  ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT · BAN TỔ CHỨC HỘI THI
                </div>
                <div className="w-24 h-0.5 bg-amber-500 mx-auto my-2" />
              </div>

              <div className="space-y-2 pt-2">
                <h2 className="font-serif text-2xl sm:text-4xl font-black text-amber-900 tracking-tight">
                  GIẤY CHỨNG NHẬN
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 italic">
                  Ban Tổ chức Hội thi trực tuyến "Hồ Chí Minh - Sáng Mãi Tên Người" chứng nhận:
                </p>
              </div>

              {/* Tên thí sinh & Chi bộ */}
              <div className="py-2 space-y-1">
                <h3 className="font-serif text-2xl sm:text-3xl font-black text-rose-900 uppercase tracking-wide">
                  Đồng chí: {latestSubmission.fullName}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-slate-700">
                  {latestSubmission.roleTitle} — {latestSubmission.unitName}
                </p>
              </div>

              {/* Lời vinh danh */}
              <div className="max-w-xl mx-auto text-xs sm:text-sm text-slate-700 leading-relaxed">
                Đã hoàn thành xuất sắc bài thi trắc nghiệm tìm hiểu về cuộc đời, thân thế, sự nghiệp của Chủ tịch Hồ Chí Minh và thực hiện 5 chuẩn mực đạo đức cách mạng theo Quy định số 144-QĐ/TW.
              </div>

              {/* Điểm & Xếp loại */}
              <div className="inline-flex items-center gap-6 px-6 py-2 rounded-xl bg-amber-100/80 border border-amber-300 font-serif">
                <div>
                  <span className="text-[10px] text-slate-600 block uppercase font-sans font-bold">Điểm số</span>
                  <span className="text-xl font-black text-rose-900">{latestSubmission.scorePercent} / 100</span>
                </div>
                <div className="w-px h-8 bg-amber-300" />
                <div>
                  <span className="text-[10px] text-slate-600 block uppercase font-sans font-bold">Xếp loại</span>
                  <span className="text-xl font-black text-emerald-800">
                    {latestSubmission.scorePercent >= 90 ? 'XUẤT SẮC' : 'GIỎI'}
                  </span>
                </div>
              </div>

              {/* Chữ ký & Con dấu đỏ */}
              <div className="grid grid-cols-2 pt-6 items-end text-xs">
                <div className="text-left space-y-1 font-mono text-[11px] text-slate-500">
                  <div>Mã số: <strong>{latestSubmission.certificateCode}</strong></div>
                  <div>Thời gian: {new Date(latestSubmission.submittedAt).toLocaleDateString('vi-VN')}</div>
                  <div className="text-emerald-700 font-bold">✓ Đã xác thực điện tử</div>
                </div>

                <div className="text-center space-y-1">
                  <div className="text-[11px] font-bold text-slate-700 uppercase">
                    TM. BAN TỔ CHỨC HỘI THI
                  </div>
                  <div className="text-[11px] font-bold text-rose-900">
                    {config.certificateSignerTitle}
                  </div>
                  <div className="w-20 h-20 rounded-full border-2 border-red-600 text-red-600 font-serif text-[9px] font-black flex items-center justify-center mx-auto my-1 rotate-[-12deg] shadow-xs">
                    ĐẢNG BỘ PHƯỜNG<br />THỦ DẦU MỘT
                  </div>
                  <div className="font-serif font-black text-slate-900 text-sm">
                    {config.certificateSignerName}
                  </div>
                </div>
              </div>
            </div>

            {/* Nút In / Tải chứng nhận */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCertificateModal(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-xs transition cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl bg-rose-800 hover:bg-rose-900 text-white font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>In Giấy Chứng Nhận</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
