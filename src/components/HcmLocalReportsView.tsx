import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  PlusCircle,
  Printer,
  Search,
  Trash2,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '../AppContext';
import { isKnownAdminEmail } from '../services/adminConfig';
import {
  createLocalReport,
  deleteLocalReport,
  fetchLocalReports,
  fetchSiteNavigation,
  type LocalReportCategory,
  type LocalReportDto,
  type ReportCategoryConfig,
} from '../services/communitySyncService';

const CATEGORY_META: Record<LocalReportCategory, { label: string; shortLabel: string; badgeCls: string }> = {
  BAI_VIET_THAM_LUAN: {
    label: 'Bài viết & Tham luận',
    shortLabel: 'Bài viết · Tham luận',
    badgeCls: 'bg-rose-100 text-rose-900 border-rose-200',
  },
  BAO_CAO_SO_TONG_KET: {
    label: 'Báo cáo Sơ kết / Tổng kết',
    shortLabel: 'Báo cáo Sơ/Tổng kết',
    badgeCls: 'bg-amber-100 text-amber-950 border-amber-200',
  },
  KE_HOACH_VAN_BAN: {
    label: 'Kế hoạch & Văn bản chỉ đạo',
    shortLabel: 'Kế hoạch · Văn bản',
    badgeCls: 'bg-indigo-100 text-indigo-900 border-indigo-200',
  },
  TAI_LIEU_CHI_BO: {
    label: 'Tài liệu Sinh hoạt Chi bộ & Khu phố',
    shortLabel: 'Tài liệu Chi bộ',
    badgeCls: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  },
};

export const HcmLocalReportsView: React.FC<{
  onBackToFoyer?: () => void;
}> = ({ onBackToFoyer }) => {
  const { currentUser } = useApp();
  const isAdmin =
    currentUser.role === 'ADMIN' ||
    isKnownAdminEmail(currentUser.email);

  const [reports, setReports] = useState<LocalReportDto[]>([]);
  const [dynamicCategories, setDynamicCategories] = useState<ReportCategoryConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | LocalReportCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeReport, setActiveReport] = useState<LocalReportDto | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  // Admin create form
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<LocalReportCategory>('BAI_VIET_THAM_LUAN');
  const [docNumber, setDocNumber] = useState('');
  const [issuedDate, setIssuedDate] = useState(() => new Date().toLocaleDateString('vi-VN'));
  const [unit, setUnit] = useState('Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh');
  const [author, setAuthor] = useState('Ban Tuyên giáo và Dân vận Đảng ủy Phường');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const showToast = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice((prev) => (prev === msg ? '' : prev)), 4000);
  };

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      const [list, nav] = await Promise.all([fetchLocalReports(), fetchSiteNavigation()]);
      if (active) {
        setReports(list);
        if (nav?.reportCategories?.length) {
          setDynamicCategories(nav.reportCategories.filter((c) => c.visible !== false));
        }
        setLoading(false);
      }
    })();
    const onNavUpdate = () => {
      void fetchSiteNavigation().then((nav) => {
        if (nav?.reportCategories?.length) {
          setDynamicCategories(nav.reportCategories.filter((c) => c.visible !== false));
        }
      });
    };
    window.addEventListener('hcm-site-nav-updated', onNavUpdate);
    return () => {
      active = false;
      window.removeEventListener('hcm-site-nav-updated', onNavUpdate);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reports
      .filter((r) => {
        if (!isAdmin && r.status === 'DRAFT') return false;
        if (selectedCategory !== 'ALL' && r.category !== selectedCategory) return false;
        if (!q) return true;
        return (
          r.title.toLowerCase().includes(q) ||
          r.docNumber.toLowerCase().includes(q) ||
          r.unit.toLowerCase().includes(q) ||
          r.author.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [reports, selectedCategory, searchQuery, isAdmin]);

  const handleToggleSpeech = (report: LocalReportDto) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('Trình duyệt hiện tại chưa hỗ trợ đọc giọng nói.');
      return;
    }
    if (speakingId === report.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      `${report.title}. Đơn vị: ${report.unit}. ${report.content || report.summary}`
    );
    utter.lang = 'vi-VN';
    utter.rate = 0.98;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(report.id);
    window.speechSynthesis.speak(utter);
  };

  const handleDownloadTxt = (report: LocalReportDto) => {
    const body = [
      report.unit.toUpperCase(),
      `Số hiệu: ${report.docNumber} | Ngày: ${report.issuedDate}`,
      `Tác giả / Bộ phận: ${report.author}`,
      '------------------------------------------------------------',
      report.title.toUpperCase(),
      '',
      report.content || report.summary,
    ].join('\n');
    const blob = new Blob(['\uFEFF' + body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.id}-phuong-thu-dau-mot.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    const created = await createLocalReport({
      title: title.trim(),
      category,
      docNumber: docNumber.trim() || 'Tài liệu địa phương',
      issuedDate: issuedDate.trim() || new Date().toLocaleDateString('vi-VN'),
      unit: unit.trim(),
      author: author.trim(),
      summary: summary.trim() || content.trim().slice(0, 180),
      content: content.trim() || summary.trim(),
      attachmentUrl: attachmentUrl.trim() || undefined,
    });
    setSubmitting(false);
    if (created) {
      setReports((prev) => [created, ...prev]);
      setTitle('');
      setDocNumber('');
      setSummary('');
      setContent('');
      setAttachmentUrl('');
      setShowCreateForm(false);
      showToast('Đã đăng tải bài viết / báo cáo địa phương thành công!');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc muốn xóa bài viết / báo cáo này khỏi hệ thống?')) return;
    const ok = await deleteLocalReport(id);
    if (ok) {
      setReports((prev) => prev.filter((r) => r.id !== id));
      if (activeReport?.id === id) setActiveReport(null);
      showToast('Đã xóa bài viết / báo cáo khỏi danh sách.');
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-10">
      {/* Hero Header */}
      <section className="rounded-3xl bg-gradient-to-br from-[#751D2C] via-[#8B2332] to-[#4A0F1A] text-white p-6 sm:p-8 shadow-xl border border-amber-400/40">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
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
                Hoạt động địa phương
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/40 text-emerald-100 text-xs font-bold">
                Phường Thủ Dầu Một · TP. Hồ Chí Minh
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-black text-white leading-tight">
              Bài Viết, Tham Luận &amp; Báo Cáo Địa Phương
            </h1>
            <p className="text-sm text-rose-100/95 leading-relaxed">
              Cổng lưu trữ chính thức các bài viết chuyên đề, tham luận, báo cáo sơ kết/tổng kết, kế hoạch chỉ đạo và tài liệu sinh hoạt Chi bộ của Đảng ủy, UBND, MTTQ và các đoàn thể Phường Thủ Dầu Một, TP. Hồ Chí Minh.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
            <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 px-5 py-3 text-center">
              <div className="text-2xl font-black text-amber-300">{reports.length}</div>
              <div className="text-[11px] text-rose-100">Bài viết &amp; Báo cáo</div>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowCreateForm((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-rose-950 font-black text-xs shadow-sm cursor-pointer transition"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{showCreateForm ? 'Đóng biểu mẫu đăng bài' : 'Đăng bài viết / báo cáo mới'}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {notice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-900 flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Admin Create Form */}
      {isAdmin && showCreateForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-3xl border-2 border-amber-300 bg-white p-5 sm:p-6 shadow-md space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-serif text-lg font-black text-rose-950 flex items-center gap-2">
              <FileText className="w-5 h-5 text-rose-800" />
              <span>Đăng Bài Viết / Báo Cáo Địa Phương Mới (Quản trị viên)</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="md:col-span-2">
              <label className="font-bold text-slate-700 block mb-1">Tiêu đề bài viết / báo cáo *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="VD: Báo cáo sơ kết 6 tháng triển khai Chỉ thị 07-CT/TW tại Phường Thủ Dầu Một..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Phân loại chuyên mục</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as LocalReportCategory)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white"
              >
                {Object.entries(CATEGORY_META).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Số hiệu / Ký hiệu</label>
                <input
                  type="text"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  placeholder="Số 52-BC/ĐU"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Ngày ban hành</label>
                <input
                  type="text"
                  value={issuedDate}
                  onChange={(e) => setIssuedDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Cơ quan / Đơn vị phát hành</label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Tác giả / Bộ phận soạn thảo</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-bold text-slate-700 block mb-1">Tóm tắt ngắn</label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Trích yếu nội dung chính của bài viết hoặc báo cáo..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-bold text-slate-700 block mb-1">Nội dung đầy đủ *</label>
              <textarea
                rows={6}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Nhập hoặc dán toàn văn bài viết, tham luận, báo cáo..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-bold text-slate-700 block mb-1">
                Đường dẫn tệp PDF / Word / Google Drive đính kèm (không bắt buộc)
              </label>
              <input
                type="url"
                value={attachmentUrl}
                onChange={(e) => setAttachmentUrl(e.target.value)}
                placeholder="https://drive.google.com/..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs cursor-pointer shadow-sm"
            >
              {submitting ? 'Đang lưu...' : 'Xuất bản Bài viết / Báo cáo'}
            </button>
          </div>
        </form>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-rose-200/80 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
              selectedCategory === 'ALL'
                ? 'bg-rose-900 text-amber-200'
                : 'bg-slate-100 text-slate-700 hover:bg-rose-50'
            }`}
          >
            Tất cả ({reports.length})
          </button>
          {(dynamicCategories.length > 0
            ? dynamicCategories
            : Object.entries(CATEGORY_META).map(([id, m]) => ({
                id,
                label: m.label,
                shortLabel: m.shortLabel,
                visible: true,
              }))
          ).map((cat) => {
            const count = reports.filter((r) => (isAdmin || r.status !== 'DRAFT') && r.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                  selectedCategory === cat.id
                    ? 'bg-rose-900 text-amber-200'
                    : 'bg-slate-100 text-slate-700 hover:bg-rose-50'
                }`}
              >
                {cat.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[250px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tiêu đề, số hiệu, đơn vị..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-700"
          />
        </div>
      </div>

      {/* Reports Grid */}
      {loading ? (
        <div className="p-10 text-center text-xs text-slate-500 bg-white rounded-3xl border border-slate-200">
          Đang tải danh sách bài viết &amp; báo cáo địa phương...
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="p-10 text-center text-xs text-slate-500 bg-white rounded-3xl border border-slate-200">
          Không tìm thấy bài viết hoặc báo cáo phù hợp.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredReports.map((report) => {
            const meta = CATEGORY_META[report.category] || CATEGORY_META.BAI_VIET_THAM_LUAN;
            const isSpeaking = speakingId === report.id;
            return (
              <article
                key={report.id}
                className="rounded-3xl border border-rose-200/80 bg-white p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  {report.coverImageUrl && (
                    <div className="w-full h-40 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                      <img src={report.coverImageUrl} alt={report.title} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {report.pinned && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-200 text-amber-950 text-[10px] font-black">
                          📌 Ghim
                        </span>
                      )}
                      {report.status === 'DRAFT' && (
                        <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-black">
                          Bản nháp
                        </span>
                      )}
                      <span className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-bold ${meta.badgeCls}`}>
                        {dynamicCategories.find((c) => c.id === report.category)?.shortLabel || meta.shortLabel}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-rose-700" />
                      <span>{report.issuedDate}</span>
                      <span>·</span>
                      <span className="text-rose-900">{report.docNumber}</span>
                    </span>
                  </div>

                  <h3
                    onClick={() => setActiveReport(report)}
                    className="font-serif text-base sm:text-lg font-black text-slate-900 hover:text-rose-800 cursor-pointer leading-snug transition"
                  >
                    {report.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
                    <span className="inline-flex items-center gap-1 font-semibold text-rose-900">
                      <Building2 className="w-3.5 h-3.5" />
                      {report.unit}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      {report.author}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{report.summary}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveReport(report)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-900 hover:bg-rose-800 text-amber-200 text-xs font-bold cursor-pointer transition"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Đọc toàn văn</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleSpeech(report)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                        isSpeaking
                          ? 'bg-amber-600 text-white'
                          : 'bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100'
                      }`}
                    >
                      {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      <span>{isSpeaking ? 'Dừng' : 'Nghe'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleDownloadTxt(report)}
                      title="Tải bản văn (.txt)"
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    {report.attachmentUrl && (
                      <a
                        href={report.attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Mở tệp đính kèm"
                        className="p-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => void handleDelete(report.id)}
                        title="Xóa bài viết"
                        className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full Reading Modal */}
      {activeReport && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveReport(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-amber-300 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-white p-5 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-amber-200">
                  <span>{CATEGORY_META[activeReport.category]?.label}</span>
                  <span>·</span>
                  <span>{activeReport.docNumber}</span>
                  <span>·</span>
                  <span>{activeReport.issuedDate}</span>
                </div>
                <h2 className="font-serif text-lg sm:text-xl font-black leading-snug">{activeReport.title}</h2>
                <div className="text-xs text-rose-100">
                  {activeReport.unit} — {activeReport.author}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveReport(null)}
                className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7 overflow-y-auto space-y-4">
              {activeReport.summary && (
                <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-3.5 text-xs sm:text-sm font-medium text-amber-950">
                  <strong>Trích yếu:</strong> {activeReport.summary}
                </div>
              )}
              <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                {activeReport.content}
              </div>
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleSpeech(activeReport)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold cursor-pointer"
                >
                  {speakingId === activeReport.id ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{speakingId === activeReport.id ? 'Dừng đọc' : 'Nghe đọc toàn văn'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadTxt(activeReport)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải bản văn (.txt)</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>In / Lưu PDF</span>
                </button>
                {activeReport.attachmentUrl && (
                  <a
                    href={activeReport.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-700 text-white text-xs font-bold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Mở tệp đính kèm</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveReport(null)}
                className="px-4 py-1.5 rounded-xl bg-rose-900 text-amber-200 text-xs font-bold cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
